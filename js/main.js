// ============================================================
// RENAISSANCE SCHOOL — MAIN.JS
// App initialization, theme toggle, scroll animations
// ============================================================

// ============================================================
// THEME MANAGEMENT
// ============================================================

function initTheme() {
  const saved = localStorage.getItem('rhs-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rhs-theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

// ============================================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================================

let scrollObserver = null;

function initScrollAnimations() {
  // Disconnect previous observer
  if (scrollObserver) scrollObserver.disconnect();

  const elements = document.querySelectorAll(
    '.animate-on-scroll, .animate-left, .animate-right, .animate-scale'
  );

  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => scrollObserver.observe(el));
}

// ============================================================
// APP INITIALIZATION
// ============================================================

function initApp() {
  // Init theme first (before render to prevent flicker)
  initTheme();

  // Render persistent components
  renderLoader();
  renderScrollProgress();
  renderNavbar();
  renderFooter();
  renderChatWidget();
  renderScrollTop();

  // Bind theme toggle
  document.addEventListener('click', (e) => {
    if (e.target.closest('#theme-toggle')) toggleTheme();
  });

  // Bind theme toggle (re-check after nav re-render)
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
}

// ============================================================
// NOTICE BAR DISMISS
// ============================================================

function dismissNoticeBar() {
  const bar = document.getElementById('notice-bar');
  if (bar) bar.style.display = 'none';
  // Shrink offsets now that notice bar is gone
  const wrapper = document.querySelector('.page-wrapper');
  if (wrapper) wrapper.style.paddingTop = '72px';
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileNav) mobileNav.style.top = '72px';
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================

document.addEventListener('keydown', (e) => {
  // Press 'H' to go home (when not in input)
  if (e.key === 'h' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
    navigate('home');
  }
  // ESC to close modals
  if (e.key === 'Escape') {
    closeLightboxBtn();
    document.getElementById('chat-panel')?.classList.remove('open');
  }
});

// ============================================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================================

document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor && !anchor.dataset.page) {
    e.preventDefault();
    const id = anchor.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
});

// ============================================================
// START APP
// ============================================================

document.addEventListener('DOMContentLoaded', initApp);
