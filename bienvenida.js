const rawUser = sessionStorage.getItem('cineflix_user');

if (!rawUser) {
  window.location.replace('/');
} else {
  let user = null;
  try {
    user = JSON.parse(rawUser);
  } catch {
    sessionStorage.removeItem('cineflix_user');
    window.location.replace('/');
  }

  if (user) {
    const displayName = user.name || 'cinéfilo';
    document.getElementById('welcomeGreeting').textContent = `¡Bienvenido, ${displayName}!`;
    document.getElementById('headerUserEmail').textContent = user.email || '';
    document.getElementById('accountName').textContent = displayName;
    document.getElementById('accountEmail').textContent = user.email || '—';
    document.getElementById('accountPlan').textContent = user.plan || 'Básico ($18.900/mes)';
  }
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('cineflix_user');
  window.location.href = '/';
});
