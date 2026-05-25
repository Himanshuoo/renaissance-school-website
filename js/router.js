// ============================================================
// RENAISSANCE SCHOOL — ROUTER.JS
// Hash-based SPA routing
// ============================================================

const routes = {
  ''         : 'home',
  'home'     : 'home',
  'about'    : 'about',
  'admissions': 'admissions',
  'academics': 'academics',
  'faculty'  : 'faculty',
  'gallery'  : 'gallery',
  'events'   : 'events',
  'contact'  : 'contact',
  'portal'   : 'portal',
  'careers'  : 'careers',
};

let currentPage = '';

function getHash() {
  return window.location.hash.replace('#', '').replace('/', '').toLowerCase().trim();
}

function navigate(page) {
  window.location.hash = page ? `/${page}` : '';
}

function handleRoute() {
  const hash = getHash();
  const routeKey = hash || '';
  const page = routes[routeKey] || routes['home'];

  if (page === currentPage) return;
  currentPage = page;

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(el => {
    el.classList.remove('active');
    if (el.dataset.page === page) el.classList.add('active');
  });
  document.querySelectorAll('.mobile-nav .nav-link').forEach(el => {
    el.classList.remove('active');
    if (el.dataset.page === page) el.classList.add('active');
  });

  // Render page
  renderPage(page);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile nav
  closeMobileNav();
}

function renderPage(page) {
  const root = document.getElementById('page-root');
  if (!root) return;

  root.innerHTML = '';
  root.className = 'page-content anim-pageSlide';

  switch(page) {
    case 'home':       root.innerHTML = getHomePage();       break;
    case 'about':      root.innerHTML = getAboutPage();      break;
    case 'admissions': root.innerHTML = getAdmissionsPage(); break;
    case 'academics':  root.innerHTML = getAcademicsPage();  break;
    case 'faculty':    root.innerHTML = getFacultyPage();    break;
    case 'gallery':    root.innerHTML = getGalleryPage();    break;
    case 'events':     root.innerHTML = getEventsPage();     break;
    case 'contact':    root.innerHTML = getContactPage();    break;
    case 'portal':     root.innerHTML = getPortalPage();     break;
    case 'careers':    root.innerHTML = getCareersPage();    break;
    default:           root.innerHTML = getHomePage();
  }

  // Init page-specific logic
  setTimeout(() => {
    initScrollAnimations();
    initCounters();
    initGallery();
    initForms();
    if (page === 'home') initHomeSlider();
    if (page === 'gallery') initLightbox();
  }, 50);
}

// Init router
window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);

// Helper: navigate via data-page attribute clicks
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-page]');
  if (el) {
    e.preventDefault();
    navigate(el.dataset.page);
  }
});
