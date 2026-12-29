const TRENDING_TITLES = [
  {
    rank: 1,
    title: 'Horizonte Carmesí',
    poster: 'assets/poster-1.jpg',
    badge: 'Nueva serie',
    year: '2026',
    rating: '16+',
    genre: 'Ciencia ficción · Suspenso',
    desc: 'Una astronauta aislada descubre un monolito pulsante en un planeta de obsidiana que altera la percepción del tiempo.'
  },
  {
    rank: 2,
    title: 'Sombras de Bogotá',
    poster: 'assets/poster-2.jpg',
    badge: 'Original',
    year: '2026',
    rating: '18+',
    genre: 'Drama criminal · Noir',
    desc: 'En una Bogotá lluviosa, un exinspector sigue la pista de una red clandestina entre callejones del centro histórico.'
  },
  {
    rank: 3,
    title: 'El Portal de la Niebla',
    poster: 'assets/poster-3.jpg',
    badge: 'Top 10',
    year: '2025',
    rating: '13+',
    genre: 'Fantasía · Aventura',
    desc: 'Un umbral esmeralda oculto en los Andes despierta antiguos guardianes y obliga a dos hermanos a cruzar de mundo.'
  },
  {
    rank: 4,
    title: 'Velocidad Nocturna',
    poster: 'assets/poster-4.jpg',
    badge: 'Película',
    year: '2026',
    rating: '16+',
    genre: 'Acción · Atraco',
    desc: 'Un piloto de escape acepta un último golpe bajo las luces de neón, donde cada segundo en el túnel decide su libertad.'
  },
  {
    rank: 5,
    title: 'Eclipse en la Mansión',
    poster: 'assets/poster-5.jpg',
    badge: 'Misterio',
    year: '2025',
    rating: '16+',
    genre: 'Terror · Sobrenatural',
    desc: 'Durante un eclipse total, los herederos de una casona frente al acantilado quedan atrapados con los secretos del pasado.'
  },
  {
    rank: 6,
    title: 'Órbita Cero',
    poster: 'assets/poster-1.jpg',
    badge: 'Película',
    year: '2025',
    rating: '13+',
    genre: 'Ciencia ficción · Aventura',
    desc: 'Cuando la señal de la estación lunar se apaga, una tripulación de rescate enfrenta lo imposible en el vacío.'
  },
  {
    rank: 7,
    title: 'Código Andino',
    poster: 'assets/poster-2.jpg',
    badge: 'Serie',
    year: '2026',
    rating: '16+',
    genre: 'Thriller · Espionaje',
    desc: 'Una filtración digital desata una persecución contrarreloj por las capitales de Latinoamérica.'
  },
  {
    rank: 8,
    title: 'Raíces de Esmeralda',
    poster: 'assets/poster-3.jpg',
    badge: 'Documental',
    year: '2025',
    rating: 'Todos',
    genre: 'Naturaleza · Colombia',
    desc: 'Un viaje visual por los páramos, selvas nubladas y ríos escondidos que guardan la biodiversidad del país.'
  },
  {
    rank: 9,
    title: 'Asfalto Rojo',
    poster: 'assets/poster-4.jpg',
    badge: 'Original',
    year: '2026',
    rating: '18+',
    genre: 'Acción · Drama',
    desc: 'Rivalidades en circuitos clandestinos llevan al límite la lealtad de un equipo de mecánicos.'
  },
  {
    rank: 10,
    title: 'La Última Vigilia',
    poster: 'assets/poster-5.jpg',
    badge: 'Miniserie',
    year: '2025',
    rating: '16+',
    genre: 'Suspenso · Psicológico',
    desc: 'Seis noches bastan para revelar quién miente dentro de una familia marcada por desapariciones inexplicables.'
  }
];

const TRANSLATIONS = {
  es: {
    signin: 'Iniciar sesión',
    heroTitle: 'Películas y series ilimitadas y mucho más',
    heroSubtitle: 'A partir de $ 18.900. Cancela cuando quieras.',
    ctaLead: '¿Quieres ver CineFlix ya? Ingresa tu email para crear una cuenta o reiniciar tu membresía.',
    emailPlaceholder: 'Email',
    getStarted: 'Comenzar',
    trendingTitle: 'Tendencias',
    reasonsTitle: 'Más motivos para unirte',
    r1Title: 'Disfruta en tu TV',
    r1Desc: 'Ve en smart TV, PlayStation, Xbox, Chromecast, Apple TV, reproductores de Blu-ray y más.',
    r2Title: 'Descarga tus series para verlas offline',
    r2Desc: 'Guarda tu contenido favorito y siempre tendrás algo para ver, incluso sin conexión.',
    r3Title: 'Disfruta donde quieras',
    r3Desc: 'Películas y series ilimitadas en tu teléfono, tablet, laptop y TV sin costo adicional.',
    r4Title: 'Crea perfiles para niños',
    r4Desc: 'Los niños vivirán aventuras con sus personajes favoritos en un espacio diseñado para ellos.',
    faqTitle: 'Preguntas frecuentes',
    q1: '¿Qué es CineFlix?',
    a1: 'CineFlix es un servicio de streaming que ofrece una gran variedad de películas, series y documentales premiados en casi cualquier pantalla conectada a internet. Todo lo que quieras ver, sin límites ni comerciales, a un costo mensual muy accesible.',
    q2: '¿Cuánto cuesta CineFlix?',
    a2: 'Disfruta CineFlix en tu smartphone, tablet, smart TV, laptop o dispositivo de streaming, todo por una tarifa plana mensual. Planes desde $ 18.900 hasta $ 44.900 COP al mes. Sin costos adicionales ni contratos.',
    q3: '¿Dónde puedo ver CineFlix?',
    a3: 'Disfruta donde quieras, cuando quieras. Inicia sesión en tu cuenta para ver contenido al instante desde cualquier computador o dispositivo con conexión a internet que cuente con la app de CineFlix, como smart TV, smartphones, tablets y consolas.',
    q4: '¿Cómo cancelo?',
    a4: 'CineFlix es flexible. Sin contratos molestos ni compromisos. Cancela la membresía online con solo dos clics. No hay cargos por cancelación. Empieza y termina cuando quieras.',
    q5: '¿Qué puedo ver en CineFlix?',
    a5: 'CineFlix tiene un amplio catálogo de películas, series, documentales, animes, producciones originales colombianas e internacionales y mucho más. Todo lo que quieras ver, cuando quieras.',
    q6: '¿Es bueno CineFlix para los niños?',
    a6: 'La experiencia de CineFlix Kids está incluida en la membresía para que los padres tengan el control mientras los niños disfrutan series y películas familiares en su propio espacio con controles parentales protegidos por PIN.',
    emailError: 'Ingresa una dirección de email válida.',
    toastSuccess: '¡Listo! Continuaremos con tu registro para:'
  },
  en: {
    signin: 'Sign In',
    heroTitle: 'Unlimited movies, TV shows, and more',
    heroSubtitle: 'Starts at COP 18,900. Cancel anytime.',
    ctaLead: 'Ready to watch? Enter your email to create or restart your membership.',
    emailPlaceholder: 'Email address',
    getStarted: 'Get Started',
    trendingTitle: 'Trending Now',
    reasonsTitle: 'More Reasons to Join',
    r1Title: 'Enjoy on your TV',
    r1Desc: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
    r2Title: 'Download your shows to watch offline',
    r2Desc: 'Save your favorites easily and always have something to watch.',
    r3Title: 'Watch everywhere',
    r3Desc: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
    r4Title: 'Create profiles for kids',
    r4Desc: 'Send kids on adventures with their favorite characters in a space made just for them.',
    faqTitle: 'Frequently Asked Questions',
    q1: 'What is CineFlix?',
    a1: 'CineFlix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.',
    q2: 'How much does CineFlix cost?',
    a2: 'Watch CineFlix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from COP 18,900 to COP 44,900 a month.',
    q3: 'Where can I watch?',
    a3: 'Watch anywhere, anytime. Sign in with your CineFlix account to watch instantly on the web or on any internet-connected device that offers the CineFlix app.',
    q4: 'How do I cancel?',
    a4: 'CineFlix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks.',
    q5: 'What can I watch on CineFlix?',
    a5: 'CineFlix has an extensive library of feature films, documentaries, TV shows, anime, award-winning originals, and more.',
    q6: 'Is CineFlix good for kids?',
    a6: 'The CineFlix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.',
    emailError: 'Please enter a valid email address.',
    toastSuccess: 'Great! Continuing registration for:'
  }
};

let currentLang = 'es';

// Render Trending Carousel
const track = document.getElementById('trendingTrack');
TRENDING_TITLES.forEach((item) => {
  const card = document.createElement('article');
  card.className = 'trending-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `#${item.rank} ${item.title}`);
  card.innerHTML = `
    <img class="trending-poster" src="${item.poster}" alt="${item.title}" loading="lazy" />
    <div class="trending-overlay">
      <span class="trending-badge">${item.badge}</span>
      <span class="trending-name">${item.title}</span>
    </div>
    <span class="trending-rank" aria-hidden="true">${item.rank}</span>
  `;

  card.addEventListener('click', () => openDetailModal(item));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDetailModal(item);
    }
  });
  track.appendChild(card);
});

// Carousel Buttons
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');

prevBtn.addEventListener('click', () => {
  track.scrollBy({ left: -Math.min(track.clientWidth * 0.8, 720), behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  track.scrollBy({ left: Math.min(track.clientWidth * 0.8, 720), behavior: 'smooth' });
});

// FAQ Accordion
const faqButtons = document.querySelectorAll('.faq-question');
faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    // Close others for clean accordion behavior
    faqButtons.forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      other.nextElementSibling.hidden = true;
    });
    if (!isExpanded) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.hidden = false;
    }
  });
});

// Email CTA Form Validation & Toast
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 4000);
}

function setupEmailForm(formId) {
  const form = document.getElementById(formId);
  const input = form.querySelector('.email-input');
  const errorEl = form.querySelector('.error-msg');

  input.addEventListener('input', () => {
    input.classList.remove('invalid');
    errorEl.textContent = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (!isValid) {
      input.classList.add('invalid');
      errorEl.textContent = TRANSLATIONS[currentLang].emailError;
      input.focus();
      return;
    }

    const submitBtn = form.querySelector('.btn-cta');
    if (submitBtn) submitBtn.disabled = true;

    window.location.href = `/registro.html?email=${encodeURIComponent(val)}`;
  });
}

setupEmailForm('heroForm');
setupEmailForm('bottomForm');

// Detail Modal
const detailModal = document.getElementById('detailModal');
const closeDetailModalBtn = document.getElementById('closeDetailModal');
const modalPoster = document.getElementById('modalPoster');
const modalRank = document.getElementById('modalRank');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');

function openDetailModal(item) {
  modalPoster.src = item.poster;
  modalPoster.alt = item.title;
  modalRank.textContent = `TOP ${item.rank}`;
  modalTitle.textContent = item.title;
  modalMeta.innerHTML = `
    <span class="meta-pill">${item.year}</span>
    <span class="meta-pill">${item.rating}</span>
    <span class="meta-pill">${item.genre}</span>
  `;
  modalDesc.textContent = item.desc;
  detailModal.hidden = false;
  closeDetailModalBtn.focus();
}

closeDetailModalBtn.addEventListener('click', () => {
  detailModal.hidden = true;
});

document.getElementById('modalGetStarted').addEventListener('click', () => {
  detailModal.hidden = true;
  document.getElementById('heroEmail').focus();
});

// Sign-In Modal
const signinModal = document.getElementById('signinModal');
const openSigninBtn = document.getElementById('openSigninBtn');
const closeSigninModalBtn = document.getElementById('closeSigninModal');
const signinForm = document.getElementById('signinForm');
const signinFeedback = document.getElementById('signinFeedback');

if (openSigninBtn && openSigninBtn.tagName === 'BUTTON') {
  openSigninBtn.addEventListener('click', () => {
    signinFeedback.textContent = '';
    signinModal.hidden = false;
    document.getElementById('signinEmail').focus();
  });
}

closeSigninModalBtn.addEventListener('click', () => {
  signinModal.hidden = true;
});

signinForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('signinEmail').value.trim();
  const pass = document.getElementById('signinPass').value;
  if (!email || !pass) {
    signinFeedback.style.color = '#ff6b6b';
    signinFeedback.textContent = currentLang === 'es'
      ? 'Por favor completa tu email y contraseña.'
      : 'Please enter your email and password.';
    return;
  }

  const submitBtn = signinForm.querySelector('.btn-signin-submit');
  if (submitBtn) submitBtn.disabled = true;
  signinFeedback.style.color = 'rgba(255, 255, 255, 0.8)';
  signinFeedback.textContent = currentLang === 'es' ? 'Verificando...' : 'Signing in...';

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok && data.ok && data.user) {
      sessionStorage.setItem('cineflix_user', JSON.stringify(data.user));
      signinFeedback.style.color = '#4ade80';
      signinFeedback.textContent = currentLang === 'es'
        ? `¡Bienvenido, ${data.user.name || data.user.email}! Redirigiendo...`
        : `Welcome back, ${data.user.name || data.user.email}! Redirecting...`;
      setTimeout(() => {
        window.location.href = '/bienvenida.html';
      }, 500);
    } else {
      signinFeedback.style.color = '#ff6b6b';
      signinFeedback.textContent = data.error || (currentLang === 'es'
        ? 'Email o contraseña incorrectos.'
        : 'Invalid email or password.');
    }
  } catch {
    signinFeedback.style.color = '#ff6b6b';
    signinFeedback.textContent = currentLang === 'es'
      ? 'Error de conexión al iniciar sesión.'
      : 'Connection error while signing in.';
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

// Close modals on backdrop click or Escape
[detailModal, signinModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    detailModal.hidden = true;
    signinModal.hidden = true;
  }
});

// Language Sync & Translation
const langSelectTop = document.getElementById('langSelectTop');
const langSelectFooter = document.getElementById('langSelectFooter');

function applyLanguage(lang) {
  currentLang = lang;
  langSelectTop.value = lang;
  langSelectFooter.value = lang;
  document.documentElement.lang = lang === 'es' ? 'es-CO' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });
}

langSelectTop.addEventListener('change', (e) => applyLanguage(e.target.value));
langSelectFooter.addEventListener('change', (e) => applyLanguage(e.target.value));
