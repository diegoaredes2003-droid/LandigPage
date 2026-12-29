const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');
const loginFeedback = document.getElementById('loginFeedback');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginFeedback.textContent = '';
  loginFeedback.className = 'auth-feedback';

  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  if (!email || !password) {
    loginFeedback.classList.add('error');
    loginFeedback.textContent = 'Por favor completa tu email y contraseña.';
    return;
  }

  loginSubmitBtn.disabled = true;
  loginSubmitBtn.textContent = 'Verificando...';

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok && data.ok && data.user) {
      sessionStorage.setItem('cineflix_user', JSON.stringify(data.user));
      const planText = String(data.user.plan || '').toLowerCase();
      let targetPage = '/basico.html';
      if (planText.includes('premium') || planText.includes('premiun')) {
        targetPage = '/premium.html';
      } else if (planText.includes('estándar') || planText.includes('estandar')) {
        targetPage = '/estandar.html';
      }
      loginFeedback.classList.add('success');
      loginFeedback.textContent = `¡Bienvenido, ${data.user.name || data.user.email}! Redirigiendo...`;
      setTimeout(() => {
        window.location.href = targetPage;
      }, 450);
    } else {
      loginFeedback.classList.add('error');
      loginFeedback.textContent = data.error || 'Email o contraseña incorrectos.';
    }
  } catch {
    loginFeedback.classList.add('error');
    loginFeedback.textContent = 'Error de conexión al iniciar sesión.';
  } finally {
    loginSubmitBtn.disabled = false;
    loginSubmitBtn.textContent = 'Iniciar sesión';
  }
});
