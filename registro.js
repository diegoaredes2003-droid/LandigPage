const registerForm = document.getElementById('registerForm');
const regName = document.getElementById('regName');
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');
const regPhone = document.getElementById('regPhone');
const regNameError = document.getElementById('regNameError');
const regEmailError = document.getElementById('regEmailError');
const regPasswordError = document.getElementById('regPasswordError');
const registerSubmitBtn = document.getElementById('registerSubmitBtn');
const registerFeedback = document.getElementById('registerFeedback');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pre-fill email if redirected from landing page CTA
const params = new URLSearchParams(window.location.search);
const prefilledEmail = params.get('email');
if (prefilledEmail) {
  regEmail.value = prefilledEmail.trim();
}

regName.addEventListener('input', () => {
  regName.classList.remove('invalid');
  regNameError.textContent = '';
});

regEmail.addEventListener('input', () => {
  regEmail.classList.remove('invalid');
  regEmailError.textContent = '';
});

regPassword.addEventListener('input', () => {
  regPassword.classList.remove('invalid');
  regPasswordError.textContent = '';
});

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  registerFeedback.textContent = '';
  registerFeedback.className = 'register-feedback';

  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const password = regPassword.value;
  const phone = regPhone.value.trim();
  const selectedPlan = registerForm.querySelector('input[name="plan"]:checked');
  const plan = selectedPlan ? selectedPlan.value : null;

  let hasError = false;

  if (!name || name.length < 2) {
    regName.classList.add('invalid');
    regNameError.textContent = 'Ingresa tu nombre completo.';
    if (!hasError) regName.focus();
    hasError = true;
  }

  if (!EMAIL_REGEX.test(email)) {
    regEmail.classList.add('invalid');
    regEmailError.textContent = 'Ingresa una dirección de email válida.';
    if (!hasError) regEmail.focus();
    hasError = true;
  }

  if (!password || password.length < 6) {
    regPassword.classList.add('invalid');
    regPasswordError.textContent = 'La contraseña debe tener al menos 6 caracteres.';
    if (!hasError) regPassword.focus();
    hasError = true;
  }

  if (hasError) return;

  registerSubmitBtn.disabled = true;
  registerSubmitBtn.textContent = 'Registrando...';

  try {
    const response = await fetch('/api/send-welcome-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, plan })
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok && data.ok) {
      registerFeedback.classList.add('success');
      registerFeedback.textContent = `¡Registro completado, ${name}! Enviamos un correo de bienvenida a ${email}.`;
      registerForm.reset();
    } else {
      registerFeedback.classList.add('error');
      registerFeedback.textContent = data.error || 'No se pudo completar el registro. Intenta de nuevo.';
    }
  } catch {
    registerFeedback.classList.add('error');
    registerFeedback.textContent = 'Error de conexión al guardar tu registro. Intenta nuevamente.';
  } finally {
    registerSubmitBtn.disabled = false;
    registerSubmitBtn.textContent = 'Completar registro';
  }
});
