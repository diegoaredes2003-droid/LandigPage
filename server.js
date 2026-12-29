require('dotenv').config();
const path = require('path');
const express = require('express');
const { sendEmail } = require('./emailService');
const { saveRegistration, authenticateUser, getVideosByPlan } = require('./supabaseService');

const app = express();
const PORT = process.env.PORT || 3000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get('/registro', (_req, res) => {
  res.sendFile(path.join(__dirname, 'registro.html'));
});

app.get('/bienvenida', (_req, res) => {
  res.sendFile(path.join(__dirname, 'bienvenida.html'));
});

app.get('/login', (_req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/basico', (_req, res) => {
  res.sendFile(path.join(__dirname, 'basico.html'));
});

app.get('/estandar', (_req, res) => {
  res.sendFile(path.join(__dirname, 'estandar.html'));
});

app.get('/premium', (_req, res) => {
  res.sendFile(path.join(__dirname, 'premium.html'));
});

/**
 * GET /api/videos?plan=basico|estandar|premium
 * Obtiene las películas configuradas en Supabase según el plan del usuario.
 */
app.get('/api/videos', async (req, res) => {
  const plan = typeof req.query.plan === 'string' ? req.query.plan : 'basico';

  try {
    const { videos } = await getVideosByPlan(plan);
    return res.status(200).json({ ok: true, plan, videos });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'No se pudieron cargar los videos desde la base de datos.'
    });
  }
});

/**
 * POST /api/send-welcome-email
 * Envía un correo de bienvenida al email proporcionado en el cuerpo de la petición.
 */
app.post('/api/send-welcome-email', async (req, res) => {
  const { email, name, phone, plan, password } = req.body || {};

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      ok: false,
      error: 'Debes proporcionar una dirección de email válida.'
    });
  }

  if (password !== undefined && password !== null && password !== '') {
    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        ok: false,
        error: 'La contraseña debe tener al menos 6 caracteres.'
      });
    }
  }

  const cleanEmail = email.trim();
  const cleanName = typeof name === 'string' && name.trim() ? name.trim() : null;
  const cleanPhone = typeof phone === 'string' && phone.trim() ? phone.trim() : null;
  const cleanPlan = typeof plan === 'string' && plan.trim() ? plan.trim() : null;
  const cleanPassword = typeof password === 'string' && password.length >= 6 ? password : null;
  const displayName = cleanName || 'cinéfilo';

  try {
    await saveRegistration({
      email: cleanEmail,
      name: cleanName,
      phone: cleanPhone,
      plan: cleanPlan,
      password: cleanPassword
    });

    const info = await sendEmail({
      to: cleanEmail,
      subject: '¡Bienvenido a CineFlix Colombia!',
      text: `Hola ${displayName}, ¡gracias por registrarte en CineFlix Colombia! Disfruta de películas y series ilimitadas desde $ 18.900 al mes.`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#000; color:#fff; padding:32px; border-radius:8px; max-width:560px;">
          <h1 style="color:#E50914; margin-top:0;">CINEFLIX</h1>
          <h2>¡Bienvenido, ${displayName}!</h2>
          <p style="color:#e5e5e5; line-height:1.5;">
            Gracias por iniciar tu registro en <strong>CineFlix Colombia</strong>. Prepárate para disfrutar películas, series y documentales ilimitados en tu TV, celular o computador.
          </p>
          <p style="color:#a3a3a3; font-size:13px; margin-top:24px;">
            Si no solicitaste este correo, puedes ignorarlo con tranquilidad.
          </p>
        </div>
      `
    });

    return res.status(200).json({
      ok: true,
      message: 'Correo de bienvenida enviado correctamente.',
      messageId: info && info.messageId ? info.messageId : null
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'No se pudo enviar el correo de bienvenida.'
    });
  }
});

/**
 * POST /api/login
 * Autentica al usuario contra la tabla `usuarios` de Supabase.
 */
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim()) || !password || typeof password !== 'string') {
    return res.status(400).json({
      ok: false,
      error: 'Ingresa un email válido y tu contraseña.'
    });
  }

  try {
    const result = await authenticateUser({ email: email.trim(), password });

    if (result.missingSecretKey) {
      return res.status(503).json({
        ok: false,
        error: 'Falta configurar SUPABASE_SECRET_KEY en el servidor para validar inicios de sesión.'
      });
    }

    if (!result.ok) {
      return res.status(401).json({
        ok: false,
        error: 'Email o contraseña incorrectos.'
      });
    }

    return res.status(200).json({
      ok: true,
      user: result.user
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'No se pudo iniciar sesión en este momento.'
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor CineFlix escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;
