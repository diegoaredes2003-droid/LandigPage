const crypto = require('crypto');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derivedKey = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (derivedKey.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derivedKey, expectedBuf);
}

/**
 * Persists a landing page registration in Supabase via the Data API.
 * Full registrations (with name and password) are stored in `usuarios`;
 * email-only captures are stored in `landing_registrations`.
 */
async function saveRegistration({ email, name = null, phone = null, plan = null, password = null }) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { saved: false, skipped: true };
  }

  const table = name && password ? 'usuarios' : 'landing_registrations';
  const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/${table}`;
  const payload = { email };
  if (name) payload.name = name;
  if (phone) payload.phone = phone;
  if (plan) payload.plan = plan;
  if (password) payload.password_hash = hashPassword(password);

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: supabaseKey,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(payload)
  });

  if (response.status === 409) {
    return { saved: false, duplicate: true };
  }

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Supabase insert failed (${response.status}): ${errorText}`);
  }

  return { saved: true, table };
}

/**
 * Authenticates a user against `public.usuarios` using SUPABASE_SECRET_KEY if present,
 * or falls back to the `get_usuario_auth` RPC with SUPABASE_PUBLISHABLE_KEY.
 */
async function authenticateUser({ email, password }) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || (!secretKey && !publishableKey)) {
    return { ok: false, missingSecretKey: true };
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  let response;

  if (secretKey) {
    const query = new URLSearchParams({
      select: 'id,name,email,plan,password_hash',
      email: `ilike.${email.trim()}`,
      limit: '1'
    });
    response = await fetch(`${baseUrl}/rest/v1/usuarios?${query.toString()}`, {
      method: 'GET',
      headers: {
        apikey: secretKey,
        Authorization: `Bearer ${secretKey}`
      }
    });
  } else {
    response = await fetch(`${baseUrl}/rest/v1/rpc/get_usuario_auth`, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_email: email.trim() })
    });
  }

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Supabase auth query failed (${response.status}): ${errorText}`);
  }

  const rows = await response.json();
  const user = Array.isArray(rows) ? rows[0] : null;
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { ok: false, invalidCredentials: true };
  }

  return {
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      plan: user.plan
    }
  };
}

/**
 * Fetches videos from `public.videos` allowed for the given plan tier.
 */
async function getVideosByPlan(plan = 'basico') {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { videos: [], skipped: true };
  }

  const lower = String(plan || '').toLowerCase();
  let allowedPlans = ['basico'];
  if (lower.includes('premium') || lower.includes('premiun')) {
    allowedPlans = ['basico', 'estandar', 'premium'];
  } else if (lower.includes('estándar') || lower.includes('estandar')) {
    allowedPlans = ['basico', 'estandar'];
  }

  const baseUrl = supabaseUrl.replace(/\/+$/, '');
  const query = new URLSearchParams({
    select: 'id,title,type,release_year,rating,quality,poster_url,video_url,description,min_plan,is_featured,sort_order',
    order: 'sort_order.asc,created_at.asc'
  });

  const response = await fetch(`${baseUrl}/rest/v1/videos?${query.toString()}`, {
    method: 'GET',
    headers: {
      apikey: supabaseKey
    }
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Supabase videos query failed (${response.status}): ${errorText}`);
  }

  const rows = await response.json();
  const videos = (Array.isArray(rows) ? rows : []).map((row) => {
    const locked = !allowedPlans.includes(row.min_plan);
    return {
      ...row,
      locked,
      video_url: locked ? null : row.video_url
    };
  });

  return { videos };
}

module.exports = { saveRegistration, hashPassword, verifyPassword, authenticateUser, getVideosByPlan };
