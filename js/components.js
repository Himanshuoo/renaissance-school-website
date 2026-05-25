// ============================================================
// RENAISSANCE SCHOOL — COMPONENTS.JS
// Navbar, Footer, Chat Widget rendering + interactions
// ============================================================

// ---- School Info Constants ----
const SCHOOL = {
  name: 'Renaissance Higher Secondary School',
  shortName: 'Renaissance HSS',
  tagline: 'Where Dreams Take Flight!',
  location: 'Lamding, Near Khongjom War Memorial, NH-02, Thoubal District, Manipur',
  affiliation: 'Council of Higher Secondary Education, Manipur',
  affiliationNo: 'PHS/160/2025',
  phone: '+91 7005153856',
  email: 'renaissancefoundation11@gmail.com',
  estd: 'Est. 2005',
  class: 'Class XI & XII Science',
};

// ============================================================
// NAVBAR
// ============================================================

function renderNavbar() {
  const navPages = [
    { label: 'Home',       page: 'home' },
    { label: 'About Us',   page: 'about' },
    { label: 'Admissions', page: 'admissions' },
    { label: 'Academics',  page: 'academics' },
    { label: 'Faculty',    page: 'faculty' },
    { label: 'Gallery',    page: 'gallery' },
    { label: 'Events',     page: 'events' },
    { label: 'Contact',    page: 'contact' },
    { label: 'Careers',    page: 'careers' },
  ];

  const noticeBar = `
    <div class="notice-bar" id="notice-bar">
      <span class="notice-badge">🎓 Admission Open</span>
      <span>Class XI Science 2026–27 &nbsp;|&nbsp; Free Coaching: NEET, JEE, CUET, Spoken English</span>
      <a href="#" data-page="admissions">Apply Now →</a>
      <button onclick="dismissNoticeBar()"
        style="background:none;border:none;color:rgba(255,255,255,0.6);cursor:pointer;margin-left:8px;font-size:1.1rem;">×</button>
    </div>
  `;

  const navbar = `
    <nav class="navbar" id="main-navbar">
      <div class="nav-container">
        <a class="nav-logo" data-page="home" href="#">
          <div class="nav-logo-icon">R</div>
          <div class="nav-logo-text">
            <span class="nav-logo-name">Renaissance HSS</span>
            <span class="nav-logo-sub">${SCHOOL.estd} · Manipur</span>
          </div>
        </a>

        <div class="nav-links" id="nav-links">
          ${navPages.map(n => `
            <a class="nav-link" data-page="${n.page}" href="#">${n.label}</a>
          `).join('')}
        </div>

        <div class="nav-actions">
          <button class="theme-toggle" id="theme-toggle" title="Toggle dark/light mode">
            <i class="fa-solid fa-moon" id="theme-icon"></i>
          </button>
          <button class="hamburger" id="hamburger">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>

    <div class="mobile-nav" id="mobile-nav">
      ${navPages.map(n => `
        <a class="nav-link" data-page="${n.page}" href="#">${n.label}</a>
      `).join('')}
      <a class="nav-link" data-page="portal" href="#" style="margin-top:8px;border-top:1px solid var(--border);padding-top:16px;">
        <i class="fa-solid fa-user" style="margin-right:8px;"></i>Student Portal
      </a>
    </div>
  `;

  // Inject
  const header = document.getElementById('site-header');
  if (header) header.innerHTML = noticeBar + navbar;

  // Sticky scroll
  const nav = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  ham?.addEventListener('click', () => {
    ham.classList.toggle('open');
    mobileNav?.classList.toggle('open');
  });
}

function closeMobileNav() {
  document.getElementById('hamburger')?.classList.remove('open');
  document.getElementById('mobile-nav')?.classList.remove('open');
}

// ============================================================
// FOOTER
// ============================================================

function renderFooter() {
  const footer = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="footer-brand">
            <div class="nav-logo" style="margin-bottom:18px;">
              <div class="nav-logo-icon" style="font-size:1.3rem;">R</div>
              <div class="nav-logo-text">
                <span class="nav-logo-name">${SCHOOL.shortName}</span>
                <span class="nav-logo-sub">${SCHOOL.estd}</span>
              </div>
            </div>
            <p class="footer-desc">
              ${SCHOOL.tagline} Nurturing excellence in Science education through quality teaching, modern facilities, and holistic development.
            </p>
            <div class="footer-affiliation">
              Affiliated to <span>${SCHOOL.affiliation}</span><br>
              Affiliation No: <span>${SCHOOL.affiliationNo}</span>
            </div>
            <div class="social-links">
              <a class="social-link" href="#" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a class="social-link" href="#" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a class="social-link" href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
              <a class="social-link" href="#" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
              <a class="social-link" href="#" title="Twitter/X"><i class="fa-brands fa-x-twitter"></i></a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="footer-heading">Quick Links</h4>
            <ul class="footer-links">
              ${[
                ['home','Home'], ['about','About Us'], ['admissions','Admissions'],
                ['academics','Academics'], ['faculty','Our Faculty'],
                ['gallery','Gallery'], ['events','Events & News'], ['careers','Careers']
              ].map(([page, label]) => `
                <li><a class="footer-link" data-page="${page}" href="#">
                  <i class="fa-solid fa-chevron-right"></i>${label}
                </a></li>
              `).join('')}
            </ul>
          </div>

          <!-- Programs -->
          <div>
            <h4 class="footer-heading">Programs</h4>
            <ul class="footer-links">
              ${[
                'Class XI Science','Class XII Science','NEET Foundation','JEE Foundation',
                'CUET Preparation','Spoken English','Doubt Clearing','Career Guidance'
              ].map(p => `<li><a class="footer-link" href="#"><i class="fa-solid fa-chevron-right"></i>${p}</a></li>`).join('')}
            </ul>
          </div>

          <!-- Contact + Newsletter -->
          <div>
            <h4 class="footer-heading">Contact Us</h4>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fa-solid fa-location-dot"></i></div>
              <div class="footer-contact-text">
                <strong>Address</strong>
                ${SCHOOL.location}
              </div>
            </div>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fa-solid fa-phone"></i></div>
              <div class="footer-contact-text">
                <strong>Phone</strong>
                <a href="tel:${SCHOOL.phone}" style="color:inherit;">${SCHOOL.phone}</a>
              </div>
            </div>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fa-solid fa-envelope"></i></div>
              <div class="footer-contact-text">
                <strong>Email</strong>
                <a href="mailto:${SCHOOL.email}" style="color:inherit;">${SCHOOL.email}</a>
              </div>
            </div>

            <h4 class="footer-heading" style="margin-top:24px;">Newsletter</h4>
            <p style="color:rgba(255,255,255,0.5);font-size:0.82rem;margin-bottom:10px;">Get updates on admissions &amp; events</p>
            <div class="newsletter-form">
              <input class="newsletter-input" type="email" placeholder="Your email address" id="footer-email">
              <button class="newsletter-btn" onclick="subscribeNewsletter()">
                <i class="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} ${SCHOOL.name}. All rights reserved.</p>
          <div style="display:flex;gap:16px;">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  const footerEl = document.getElementById('site-footer');
  if (footerEl) footerEl.innerHTML = footer;
}

function subscribeNewsletter() {
  const email = document.getElementById('footer-email');
  if (!email?.value || !email.value.includes('@')) {
    showToast('Please enter a valid email address.', 'error');
    return;
  }
  showToast('🎉 Subscribed successfully! Thank you.', 'success');
  email.value = '';
}

// ============================================================
// CHAT WIDGET
// ============================================================

function renderChatWidget() {
  const widget = `
    <div class="chat-widget" id="chat-widget">
      <div class="chat-bubble" id="chat-bubble" onclick="toggleChat()" title="Chat with us">
        <i class="fa-brands fa-whatsapp"></i>
        <span class="chat-dot"></span>
      </div>
      <div class="chat-panel" id="chat-panel">
        <div class="chat-panel-header">
          <div class="chat-school-icon"><i class="fa-solid fa-graduation-cap"></i></div>
          <div>
            <h4>Renaissance HSS</h4>
            <p>Typically replies within minutes</p>
          </div>
          <div class="chat-online-dot"></div>
        </div>
        <div class="chat-body">
          <div class="chat-msg">
            👋 <strong>Hello!</strong> Welcome to Renaissance Higher Secondary School. How can we help you today?
          </div>
          <div class="chat-msg">
            📋 We're now accepting admissions for <strong>Class XI Science 2026–27</strong>. Free coaching for NEET, JEE & CUET!
          </div>
        </div>
        <div class="chat-footer">
          <a class="chat-quick-btn" href="https://wa.me/917005153856?text=Hello%2C%20I%20want%20to%20know%20about%20admissions" target="_blank">
            <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
          </a>
          <a class="chat-quick-btn" data-page="admissions" href="#">
            <i class="fa-solid fa-file-alt"></i> Apply for Admission
          </a>
          <a class="chat-quick-btn" data-page="contact" href="#">
            <i class="fa-solid fa-phone"></i> Contact Us
          </a>
        </div>
      </div>
    </div>
  `;

  const chatEl = document.getElementById('chat-container');
  if (chatEl) chatEl.innerHTML = widget;
}

function toggleChat() {
  document.getElementById('chat-panel')?.classList.toggle('open');
}

// Close chat on outside click
document.addEventListener('click', (e) => {
  const widget = document.getElementById('chat-widget');
  if (widget && !widget.contains(e.target)) {
    document.getElementById('chat-panel')?.classList.remove('open');
  }
});

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================

function showToast(message, type = 'info', duration = 3500) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ============================================================
// SCROLL TO TOP
// ============================================================

function renderScrollTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.id = 'back-to-top';
  btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
  btn.title = 'Back to top';
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
}

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================

function renderScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.id = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + '%';
  });
}

// ============================================================
// PAGE LOADER
// ============================================================

function renderLoader() {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.id = 'page-loader';
  loader.innerHTML = `
    <div class="loader-inner">
      <div class="loader-ring"></div>
      <p class="loader-text">Renaissance HSS</p>
    </div>
  `;
  document.body.prepend(loader);

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
}
