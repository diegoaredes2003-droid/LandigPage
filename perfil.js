const PLAN_META = {
  basico: { label: 'Plan Básico', price: '$ 18.900 / mes' },
  estandar: { label: 'Plan Estándar', price: '$ 26.900 / mes' },
  premium: { label: 'Plan Premium', price: '$ 38.900 / mes' }
};

const PLAN_LABELS = {
  basico: 'Plan Básico',
  estandar: 'Plan Estándar',
  premium: 'Plan Premium'
};

function normalizePlanKey(planText) {
  const lower = String(planText || '').toLowerCase();
  if (lower.includes('premium') || lower.includes('premiun')) return 'premium';
  if (lower.includes('estándar') || lower.includes('estandar')) return 'estandar';
  return 'basico';
}

function mapVideoRow(row) {
  return {
    id: row.id,
    title: row.title,
    type: row.type,
    year: row.release_year || '2026',
    rating: row.rating || '13+',
    quality: row.quality || 'HD',
    poster: row.poster_url || 'assets/poster-1.jpg',
    videoUrl: row.video_url || null,
    desc: row.description || '',
    minPlan: row.min_plan || 'basico',
    isFeatured: Boolean(row.is_featured),
    locked: Boolean(row.locked)
  };
}

const rawUser = sessionStorage.getItem('cineflix_user');
if (!rawUser) {
  window.location.replace('/login.html');
} else {
  let user = null;
  try {
    user = JSON.parse(rawUser);
  } catch {
    sessionStorage.removeItem('cineflix_user');
    window.location.replace('/login.html');
  }

  if (user) {
    const userPlanKey = normalizePlanKey(user.plan);
    const pagePlanKey = document.body.dataset.plan || 'basico';

    if (userPlanKey !== pagePlanKey) {
      window.location.replace(`/${userPlanKey}.html`);
    } else {
      const meta = PLAN_META[pagePlanKey] || PLAN_META.basico;
      const displayName = user.name || 'cinéfilo';

      document.getElementById('headerUserName').textContent = displayName.split(' ')[0];
      document.getElementById('accountName').textContent = displayName;
      document.getElementById('accountEmail').textContent = user.email || '—';
      document.getElementById('accountPlan').textContent = `${meta.label} (${meta.price})`;

      const toast = document.getElementById('toast');
      let toastTimer = null;
      function showToast(msg) {
        toast.textContent = msg;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.hidden = true;
        }, 3000);
      }

      // Detail Modal
      const detailModal = document.getElementById('detailModal');
      const closeDetailModal = document.getElementById('closeDetailModal');
      const modalPoster = document.getElementById('modalPoster');
      const modalQuality = document.getElementById('modalQuality');
      const modalTitle = document.getElementById('modalTitle');
      const modalMeta = document.getElementById('modalMeta');
      const modalDesc = document.getElementById('modalDesc');
      const modalPlayBtn = document.getElementById('modalPlayBtn');

      // Upgrade Modal
      const upgradeModal = document.getElementById('upgradeModal');
      const closeUpgradeModal = document.getElementById('closeUpgradeModal');
      const dismissUpgradeBtn = document.getElementById('dismissUpgradeBtn');
      const upgradeTitle = document.getElementById('upgradeTitle');
      const upgradeDesc = document.getElementById('upgradeDesc');
      const upgradePlanLink = document.getElementById('upgradePlanLink');

      if (upgradePlanLink && user.email) {
        upgradePlanLink.href = `/registro.html?email=${encodeURIComponent(user.email)}`;
      }

      function openUpgradeModal(movie) {
        detailModal.hidden = true;
        const requiredLabel = PLAN_LABELS[movie.minPlan] || 'Plan Premium';
        upgradeTitle.textContent = `"${movie.title}" es exclusivo de ${requiredLabel}`;
        upgradeDesc.textContent = `Actualmente tienes el ${meta.label}. Cambia al ${requiredLabel} ($ 38.900 / mes) para desbloquear "${movie.title}" en 4K Ultra HD + HDR y disfrutar de todo el catálogo VIP.`;
        upgradeModal.hidden = false;
        closeUpgradeModal.focus();
      }

      function hideUpgradeModal() {
        upgradeModal.hidden = true;
      }

      closeUpgradeModal.addEventListener('click', hideUpgradeModal);
      dismissUpgradeBtn.addEventListener('click', hideUpgradeModal);
      upgradeModal.addEventListener('click', (e) => {
        if (e.target === upgradeModal) hideUpgradeModal();
      });

      let heroMovie = null;
      let activeMovie = null;
      let allVideos = [];

      // Video Player Modal
      const playerModal = document.getElementById('playerModal');
      const closePlayerModal = document.getElementById('closePlayerModal');
      const playerTitle = document.getElementById('playerTitle');
      const playerQuality = document.getElementById('playerQuality');
      const videoEl = document.getElementById('movieVideoPlayer');

      function openVideoPlayer(movie) {
        if (!movie) return;
        if (movie.locked || !movie.videoUrl) {
          openUpgradeModal(movie);
          return;
        }
        detailModal.hidden = true;
        playerTitle.textContent = movie.title;
        playerQuality.textContent = movie.quality;
        videoEl.poster = movie.poster;
        videoEl.src = movie.videoUrl;
        playerModal.hidden = false;
        videoEl.play().catch(() => {});
        closePlayerModal.focus();
      }

      function stopVideoPlayer() {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.load();
        playerModal.hidden = true;
      }

      closePlayerModal.addEventListener('click', stopVideoPlayer);
      playerModal.addEventListener('click', (e) => {
        if (e.target === playerModal) stopVideoPlayer();
      });

      function openMovieModal(movie) {
        if (!movie) return;
        activeMovie = movie;
        modalPoster.src = movie.poster;
        modalPoster.alt = movie.title;
        modalQuality.textContent = movie.quality;
        modalTitle.textContent = movie.title;
        modalMeta.innerHTML = `
          <span class="meta-pill">${movie.year}</span>
          <span class="meta-pill">${movie.rating}</span>
          <span class="meta-pill">${movie.type}</span>
        `;
        modalDesc.textContent = movie.desc;
        detailModal.hidden = false;
      }

      closeDetailModal.addEventListener('click', () => {
        detailModal.hidden = true;
      });

      detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) detailModal.hidden = true;
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!playerModal.hidden) stopVideoPlayer();
          detailModal.hidden = true;
          upgradeModal.hidden = true;
        }
      });

      document.getElementById('heroPlayBtn').addEventListener('click', () => {
        openVideoPlayer(heroMovie);
      });

      document.getElementById('heroInfoBtn').addEventListener('click', () => {
        openMovieModal(heroMovie);
      });

      modalPlayBtn.addEventListener('click', () => {
        openVideoPlayer(activeMovie);
      });

      function renderRow(containerId, items) {
        const track = document.getElementById(containerId);
        track.innerHTML = '';
        items.forEach((movie) => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = movie.locked ? 'browse-card is-locked' : 'browse-card';
          const badgeHtml = movie.locked
            ? `<span class="browse-card-lock">Solo ${PLAN_LABELS[movie.minPlan] || 'Premium'}</span>`
            : `<span class="browse-card-quality">${movie.quality}</span>`;
          const centerIcon = movie.locked
            ? '<span class="browse-card-play lock-icon" aria-hidden="true">🔒</span>'
            : '<span class="browse-card-play" aria-hidden="true">▶</span>';

          card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy" />
            <div class="browse-card-overlay">
              ${badgeHtml}
              ${centerIcon}
              <strong class="browse-card-title">${movie.title}</strong>
              <span class="browse-card-meta">${movie.type} · ${movie.year}</span>
            </div>
          `;
          card.addEventListener('click', () => openVideoPlayer(movie));
          track.appendChild(card);
        });
      }

      function applyVideosToUI(videos) {
        if (!videos.length) return;

        const unlocked = videos.filter((v) => !v.locked);
        heroMovie =
          unlocked.find((v) => v.isFeatured && v.minPlan === pagePlanKey) ||
          unlocked.find((v) => v.isFeatured) ||
          unlocked[0] ||
          videos[0];

        document.getElementById('heroTitle').textContent = heroMovie.title.toUpperCase();
        document.getElementById('heroDesc').textContent = heroMovie.desc;

        const tierVideos = videos.filter((v) => v.minPlan === pagePlanKey || v.locked);
        const row2Items = tierVideos.length >= 2 ? tierVideos : videos.slice().reverse();

        renderRow('row1Track', videos);
        renderRow('row2Track', row2Items);
      }

      async function loadVideosFromDatabase() {
        try {
          const response = await fetch(`/api/videos?plan=${encodeURIComponent(pagePlanKey)}`);
          const data = await response.json().catch(() => ({}));
          if (!response.ok || !data.ok || !Array.isArray(data.videos)) {
            throw new Error(data.error || 'Error al cargar videos');
          }
          allVideos = data.videos.map(mapVideoRow);
          applyVideosToUI(allVideos);
        } catch {
          showToast('No se pudo cargar el catálogo desde la base de datos.');
        }
      }

      loadVideosFromDatabase();

      // Filter links in top navbar
      document.querySelectorAll('.browse-links a[data-filter]').forEach((link) => {
        link.addEventListener('click', (e) => {
          document.querySelectorAll('.browse-links a').forEach((a) => a.classList.remove('active'));
          link.classList.add('active');
          const filter = link.dataset.filter;
          if (!allVideos.length) return;

          if (filter === 'all' || filter === 'mylist') {
            applyVideosToUI(allVideos);
          } else {
            e.preventDefault();
            const filtered = allVideos.filter((m) => m.type === filter);
            const list = filtered.length ? filtered : allVideos;
            renderRow('row1Track', list);
            renderRow('row2Track', list.slice().reverse());
          }
        });
      });

      // Profile dropdown toggle
      const profileBtn = document.getElementById('profileMenuBtn');
      const profileDropdown = document.getElementById('profileDropdown');
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !profileDropdown.hidden;
        profileDropdown.hidden = isOpen;
        profileBtn.setAttribute('aria-expanded', String(!isOpen));
      });

      document.addEventListener('click', () => {
        profileDropdown.hidden = true;
        profileBtn.setAttribute('aria-expanded', 'false');
      });

      // Navbar scroll background
      const nav = document.getElementById('browseNav');
      window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 24);
      });

      document.getElementById('notifBtn').addEventListener('click', () => {
        showToast(`Tu ${meta.label} está activo y al día.`);
      });

      document.getElementById('searchToggleBtn').addEventListener('click', () => {
        const unlockedCount = allVideos.filter((v) => !v.locked).length;
        showToast(`Tienes ${unlockedCount} títulos disponibles en tu ${meta.label}.`);
      });
    }
  }
}

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('cineflix_user');
    window.location.href = '/';
  });
}
