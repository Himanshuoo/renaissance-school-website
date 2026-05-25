// ============================================================
// RENAISSANCE SCHOOL — HOME.JS
// Home page HTML + counters, sliders, parallax
// ============================================================

function getHomePage() {
  return `
  <!-- ===== HERO SECTION ===== -->
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-overlay"></div>
    <div class="hero-pattern"></div>

    <div class="hero-content container">
      <div style="max-width:680px;">
        <div class="hero-eyebrow">
          <i class="fa-solid fa-star"></i>
          Admissions Open 2026–27 · Class XI Science
        </div>

        <h1 class="hero-title">
          Building Bright Futures
          <span class="gold-text">Through Quality Education</span>
        </h1>

        <p class="hero-subtitle">
          Renaissance Higher Secondary School — a premier institution in Manipur dedicated to nurturing academic excellence, character, and lifelong success.
        </p>

        <div class="hero-location">
          <i class="fa-solid fa-location-dot"></i>
          Lamding, NH-02, Thoubal District, Manipur
        </div>

        <div class="hero-cta">
          <a class="btn btn-gold btn-lg" data-page="admissions" href="#">
            <i class="fa-solid fa-file-alt"></i> Apply Now
          </a>
          <a class="btn btn-outline-white btn-lg" data-page="contact" href="#">
            <i class="fa-solid fa-calendar"></i> Book Campus Visit
          </a>
        </div>

        <div class="hero-chips">
          <div class="hero-chip"><i class="fa-solid fa-check-circle"></i> Co-Education</div>
          <div class="hero-chip"><i class="fa-solid fa-check-circle"></i> Wi-Fi Campus</div>
          <div class="hero-chip"><i class="fa-solid fa-check-circle"></i> Smart Classrooms</div>
          <div class="hero-chip"><i class="fa-solid fa-check-circle"></i> 24×7 CCTV</div>
          <div class="hero-chip"><i class="fa-solid fa-check-circle"></i> Well-curated Library</div>
        </div>
      </div>
    </div>

    <div class="hero-scroll-hint">
      <i class="fa-solid fa-chevron-down"></i>
      <span>Scroll to explore</span>
    </div>
  </section>

  <!-- ===== FREE COACHING ANNOUNCEMENT ===== -->
  <section class="section-sm" style="background:var(--bg-secondary);">
    <div class="container">
      <div class="announcement-banner animate-on-scroll">
        <div class="announcement-tag">🎉 Special Announcement</div>
        <h2 class="announcement-title">FREE Coaching Classes Starting <span style="color:var(--gold-dark);">26th March, 2026</span></h2>
        <p style="color:var(--text-secondary);margin-bottom:20px;max-width:600px;margin-left:auto;margin-right:auto;">
          For Class XI Science students — we offer absolutely free coaching to help you excel in competitive exams
        </p>
        <div class="coaching-tags">
          <span class="coaching-tag"><i class="fa-solid fa-flask" style="margin-right:6px;"></i>XI Sc. Foundation</span>
          <span class="coaching-tag"><i class="fa-solid fa-comments" style="margin-right:6px;"></i>Spoken English</span>
          <span class="coaching-tag" style="background:var(--accent-red);">NEET</span>
          <span class="coaching-tag" style="background:var(--emerald-dark);">JEE</span>
          <span class="coaching-tag" style="background:var(--gold-dark);color:var(--primary-dark);">CUET</span>
          <span class="coaching-tag">& Other Competitive Exams</span>
        </div>
        <a class="btn btn-primary mt-16" data-page="admissions" href="#">
          <i class="fa-solid fa-arrow-right"></i> Enrol Now — It's Free!
        </a>
      </div>
    </div>
  </section>

  <!-- ===== STATS SECTION ===== -->
  <section class="stats-section">
    <div class="container">
      <div class="grid-4">
        <div class="stat-item animate-on-scroll delay-1">
          <span class="stat-icon">🎓</span>
          <div class="stat-number"><span class="counter" data-target="500">0</span><span class="stat-suffix">+</span></div>
          <div class="stat-label">Students Enrolled</div>
        </div>
        <div class="stat-item animate-on-scroll delay-2">
          <span class="stat-icon">👨‍🏫</span>
          <div class="stat-number"><span class="counter" data-target="25">0</span><span class="stat-suffix">+</span></div>
          <div class="stat-label">Expert Teachers</div>
        </div>
        <div class="stat-item animate-on-scroll delay-3">
          <span class="stat-icon">🏆</span>
          <div class="stat-number"><span class="counter" data-target="95">0</span><span class="stat-suffix">%</span></div>
          <div class="stat-label">Pass Results</div>
        </div>
        <div class="stat-item animate-on-scroll delay-4">
          <span class="stat-icon">📅</span>
          <div class="stat-number"><span class="counter" data-target="20">0</span><span class="stat-suffix">+</span></div>
          <div class="stat-label">Years of Excellence</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== WHY CHOOSE US ===== -->
  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-star"></i> Why Choose Us</div>
        <h2 class="section-title">A School That <span class="highlight">Truly Cares</span></h2>
        <div class="section-divider">
          <div class="line"></div><div class="dot"></div><div class="line right"></div>
        </div>
        <p class="section-subtitle">Everything you need for a world-class education experience — right here in Manipur.</p>
      </div>

      <div class="grid-3">
        ${[
          { icon: 'fa-users-between-lines', title: 'Experienced & Dedicated Faculty', desc: 'Our teachers bring passion, expertise, and years of experience to deliver the best education.' },
          { icon: 'fa-desktop', title: 'Smart Classrooms', desc: 'Digital learning with interactive whiteboards, projectors, and tech-enabled teaching methods.' },
          { icon: 'fa-flask', title: 'Well-Equipped Science Labs', desc: 'Modern physics, chemistry, and biology labs with latest instruments for hands-on learning.' },
          { icon: 'fa-laptop-code', title: 'Digital Learning Support', desc: 'Online resources, recorded lectures, and e-learning tools available to all students 24/7.' },
          { icon: 'fa-book-open', title: 'Rich Library', desc: 'A well-curated collection of books, journals, and digital resources to support every learner.' },
          { icon: 'fa-compass', title: 'Career Guidance & Mentorship', desc: 'Dedicated counselors guide students toward their dream colleges and career paths.' },
          { icon: 'fa-shield-halved', title: 'Safe & Disciplined Campus', desc: '24×7 CCTV surveillance and a structured environment that keeps students safe and focused.' },
          { icon: 'fa-wifi', title: 'Wi-Fi Campus', desc: 'High-speed internet access across the entire campus for seamless digital learning.' },
          { icon: 'fa-trophy', title: 'Proven Results', desc: 'Consistently outstanding Board results and competitive exam selections every year.' },
        ].map((f, i) => `
          <div class="feature-card animate-on-scroll delay-${(i % 3) + 1}">
            <div class="feature-icon"><i class="fa-solid ${f.icon}"></i></div>
            <h3 style="font-size:1.05rem;margin-bottom:10px;">${f.title}</h3>
            <p style="font-size:0.88rem;">${f.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- ===== PROGRAMS ===== -->
  <section class="section" style="background:var(--bg-secondary);">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-book"></i> Our Programs</div>
        <h2 class="section-title">Courses <span class="highlight">Offered</span></h2>
        <div class="section-divider">
          <div class="line"></div><div class="dot"></div><div class="line right"></div>
        </div>
        <p class="section-subtitle">Rigorous academic programs with free coaching designed to prepare students for success.</p>
      </div>

      <div class="grid-3">
        <div class="program-card animate-on-scroll delay-1">
          <div class="program-header" style="background:linear-gradient(135deg,#1a3a6e,#2556a8);">
            <span class="program-icon">🔬</span>
            <h3>Science Stream — Class XI</h3>
            <p>Physics · Chemistry · Biology · Mathematics</p>
          </div>
          <div class="program-body">
            ${['PCB & PCM available','CUET & NEET oriented','Free Foundation Classes','Smart classroom delivery','Experienced subject experts'].map(f => `
              <div class="program-feature"><i class="fa-solid fa-check"></i>${f}</div>
            `).join('')}
            <a class="btn btn-primary mt-24" style="width:100%;justify-content:center;" data-page="admissions" href="#">Apply for Class XI</a>
          </div>
        </div>

        <div class="program-card animate-on-scroll delay-2">
          <div class="program-header" style="background:linear-gradient(135deg,#16a34a,#22c55e);">
            <span class="program-icon">⚗️</span>
            <h3>Science Stream — Class XII</h3>
            <p>Advanced Science with Board Preparation</p>
          </div>
          <div class="program-body">
            ${['Board exam focused','Intensive revision classes','NEET / JEE crash course','Mock tests & assessments','100% result support'].map(f => `
              <div class="program-feature"><i class="fa-solid fa-check"></i>${f}</div>
            `).join('')}
            <a class="btn btn-primary mt-24" style="width:100%;justify-content:center;background:linear-gradient(135deg,#16a34a,#22c55e);" data-page="admissions" href="#">Apply for Class XII</a>
          </div>
        </div>

        <div class="program-card animate-on-scroll delay-3">
          <div class="program-header" style="background:linear-gradient(135deg,#d4a800,#f5c518);color:#1a3a6e;">
            <span class="program-icon">🏆</span>
            <h3>FREE Coaching Program</h3>
            <p style="color:rgba(26,58,110,0.75);">Competitive Exam Preparation</p>
          </div>
          <div class="program-body">
            ${['NEET Foundation','JEE Foundation','CUET Preparation','Spoken English','Doubt-Clearing Sessions'].map(f => `
              <div class="program-feature"><i class="fa-solid fa-check" style="color:var(--gold-dark);"></i>${f}</div>
            `).join('')}
            <div class="mt-24" style="background:rgba(245,197,24,0.1);border:1px solid var(--gold);border-radius:var(--radius-md);padding:14px;text-align:center;">
              <strong style="color:var(--gold-dark);font-size:1.1rem;">Completely FREE</strong><br>
              <span style="font-size:0.82rem;color:var(--text-secondary);">For all enrolled students</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== GALLERY PREVIEW ===== -->
  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-images"></i> Campus Life</div>
        <h2 class="section-title">Our <span class="highlight">Campus Gallery</span></h2>
        <div class="section-divider">
          <div class="line"></div><div class="dot"></div><div class="line right"></div>
        </div>
      </div>

      <div class="gallery-grid" style="margin-bottom:36px;">
        ${[
          { img: 'gallery1.png', label: 'Smart Classrooms' },
          { img: 'gallery2.png', label: 'Science Laboratory' },
          { img: 'gallery3.png', label: 'School Library' },
          { img: 'gallery4.png', label: 'Cultural Events' },
          { img: 'hero_banner.png', label: 'School Campus' },
          { img: 'gallery2.png', label: 'Practical Sessions' },
        ].map((item, i) => `
          <div class="gallery-item animate-on-scroll delay-${(i % 3) + 1}" 
               onclick="openLightbox('images/${item.img}', '${item.label}')">
            <img src="images/${item.img}" alt="${item.label}" loading="lazy">
            <div class="gallery-overlay">
              <div class="gallery-overlay-text"><i class="fa-solid fa-expand"></i> ${item.label}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="text-center">
        <a class="btn btn-outline" data-page="gallery" href="#">
          <i class="fa-solid fa-images"></i> View Full Gallery
        </a>
      </div>
    </div>
  </section>

  <!-- ===== PRINCIPAL'S MESSAGE ===== -->
  <section class="principal-section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-quote-left"></i> Principal's Message</div>
        <h2 class="section-title">A Word From Our <span class="highlight">Principal</span></h2>
      </div>

      <div class="principal-card animate-on-scroll">
        <div class="principal-img-wrap">
          <img class="principal-img" src="images/principal.png" alt="School Principal">
          <div class="principal-name-overlay">
            <h4 style="color:#fff;margin-bottom:4px;">Principal</h4>
            <p style="color:rgba(255,255,255,0.75);font-size:0.85rem;">Renaissance Higher Secondary School</p>
          </div>
        </div>
        <div class="principal-info">
          <div class="quote-icon">"</div>
          <h3 style="margin-bottom:16px;">We Prepare Students — Not Just for Exams, <span style="color:var(--gold-dark);">But for Life.</span></h3>
          <p style="margin-bottom:18px;">
            At Renaissance Higher Secondary School, our philosophy goes beyond textbooks. We believe every student carries within them the potential for greatness — and our mission is to unlock it.
          </p>
          <p style="margin-bottom:18px;">
            Our dedicated faculty, modern infrastructure, and holistic approach to education ensure that each student receives the attention, support, and opportunities they deserve. Whether it's preparing for NEET, JEE, or simply developing a love for learning — we are with you at every step.
          </p>
          <p style="margin-bottom:24px;">
            We invite families to be part of the <strong>Renaissance family</strong> — where dreams don't just take flight, they soar.
          </p>
          <div style="display:flex;align-items:center;gap:16px;">
            <div>
              <div style="font-weight:700;color:var(--text-heading);">— Principal, Renaissance HSS</div>
              <div style="font-size:0.82rem;color:var(--text-muted);">M.Sc., B.Ed., 15+ Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== TESTIMONIALS ===== -->
  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-heart"></i> Testimonials</div>
        <h2 class="section-title">What Parents & Students <span class="highlight">Say</span></h2>
        <div class="section-divider">
          <div class="line"></div><div class="dot"></div><div class="line right"></div>
        </div>
      </div>

      <div class="grid-3">
        ${[
          { name:'Priya Sharma', role:'Parent of Class XII Student', initials:'PS',
            text:'Renaissance HSS has transformed my daughter. The teachers genuinely care about every student\'s progress. The free NEET coaching is a game-changer for families like ours.' },
          { name:'Rahul Meitei', role:'Class XII Student', initials:'RM',
            text:'The smart classrooms and lab facilities here are incredible. I cleared my NEET foundation exam with confidence thanks to the free coaching program. Truly grateful!' },
          { name:'Sunita Devi', role:'Parent of Class XI Student', initials:'SD',
            text:'The school environment is disciplined yet nurturing. CCTV, Wi-Fi, library — everything is top class. We feel secure sending our child here every day.' },
          { name:'Amit Singh', role:'Alumni, Now in MBBS', initials:'AS',
            text:'Renaissance gave me the foundation I needed. The biology labs, the doubt-clearing sessions, the mentorship — all of it shaped who I am today. Forever thankful!' },
          { name:'Kavita Thokchom', role:'Parent of Class XI Student', initials:'KT',
            text:'The dedication of the principal and staff is visible in every student\'s performance. This school is truly different — it\'s a family.' },
          { name:'Rohan Laishram', role:'Class XI Science Student', initials:'RL',
            text:'I chose Renaissance because of the free coaching and modern facilities. The teachers explain concepts so clearly. My JEE prep is going great!' },
        ].map((t, i) => `
          <div class="testimonial-card animate-on-scroll delay-${(i % 3) + 1}">
            <div class="testimonial-stars">
              ${'<i class="fa-solid fa-star"></i>'.repeat(5)}
            </div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar-initials">${t.initials}</div>
              <div>
                <div class="testimonial-name">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- ===== UPCOMING EVENTS ===== -->
  <section class="section" style="background:var(--bg-secondary);">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-calendar"></i> Upcoming Events</div>
        <h2 class="section-title">Latest <span class="highlight">News & Events</span></h2>
        <div class="section-divider">
          <div class="line"></div><div class="dot"></div><div class="line right"></div>
        </div>
      </div>

      <div class="grid-2">
        ${[
          { day:'26', month:'Mar', tag:'Coaching', title:'Free Coaching Classes Begin', time:'9:00 AM', venue:'Main Campus', type:'new' },
          { day:'01', month:'Jun', tag:'Admission', title:'Class XI Admission Deadline', time:'4:00 PM', venue:'Admin Office', type:'important' },
          { day:'15', month:'Jun', tag:'Academic', title:'New Academic Session 2026–27 Begins', time:'8:00 AM', venue:'Campus', type:'' },
          { day:'20', month:'Jun', tag:'Event', title:'Annual Science Exhibition', time:'10:00 AM', venue:'School Auditorium', type:'' },
          { day:'05', month:'Jul', tag:'Exam', title:'First Internal Assessment — Science', time:'9:00 AM', venue:'Exam Hall', type:'' },
          { day:'15', month:'Aug', tag:'Event', title:'Independence Day Celebration', time:'8:00 AM', venue:'School Ground', type:'' },
        ].map(e => `
          <div class="event-card animate-on-scroll">
            <div class="event-date-block">
              <span class="event-day">${e.day}</span>
              <span class="event-month">${e.month}</span>
            </div>
            <div class="event-body">
              <div class="event-tag">
                <span class="badge badge-primary">${e.tag}</span>
                ${e.type === 'new' ? '<span class="badge badge-green" style="margin-left:6px;">New</span>' : ''}
                ${e.type === 'important' ? '<span class="badge badge-red" style="margin-left:6px;">Important</span>' : ''}
              </div>
              <div class="event-title">${e.title}</div>
              <div class="event-meta">
                <i class="fa-regular fa-clock"></i>${e.time}
                <span style="margin:0 6px;">·</span>
                <i class="fa-solid fa-location-dot"></i>${e.venue}
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="text-center mt-48">
        <a class="btn btn-outline" data-page="events" href="#">
          <i class="fa-solid fa-calendar-alt"></i> View All Events
        </a>
      </div>
    </div>
  </section>

  <!-- ===== OUR FOCUS ===== -->
  <section class="section" style="background:linear-gradient(135deg,var(--primary-dark),var(--primary));">
    <div class="container text-center">
      <div class="section-badge" style="background:rgba(245,197,24,0.15);border-color:rgba(245,197,24,0.3);color:var(--gold-light);margin:0 auto 20px;" >
        <i class="fa-solid fa-bullseye"></i> Our Focus
      </div>
      <h2 style="color:#fff;margin-bottom:16px;">
        Get Strong Foundation With Our <span style="color:var(--gold);">Free Coaching Support</span>
      </h2>
      <p style="color:rgba(255,255,255,0.75);max-width:600px;margin:0 auto 40px;font-size:1.05rem;">
        <em>We Prepare Students — Not Just For Exams, But For Life.</em>
      </p>
      <div style="display:flex;gap:20px;flex-wrap:wrap;justify-content:center;">
        <a class="btn btn-gold btn-lg" data-page="admissions" href="#">
          <i class="fa-solid fa-file-pen"></i> Apply Today
        </a>
        <a class="btn btn-outline-white btn-lg" href="tel:+917005153856">
          <i class="fa-solid fa-phone"></i> Call Us Now
        </a>
        <a class="btn btn-outline-white btn-lg" href="https://wa.me/917005153856" target="_blank">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    </div>
  </section>

  <!-- ===== LIGHTBOX ===== -->
  <div class="lightbox" id="lightbox" onclick="closeLightbox(event)">
    <img id="lightbox-img" src="" alt="">
    <button class="lightbox-close" onclick="closeLightboxBtn()"><i class="fa-solid fa-xmark"></i></button>
  </div>
  `;
}

// ---- Counter Animation ----
let countersStarted = false;

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const startCounters = () => {
    if (countersStarted) return;
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const update = () => {
        current = Math.min(current + step, target);
        counter.textContent = Math.floor(current).toLocaleString();
        if (current < target) requestAnimationFrame(update);
      };
      update();
    });
    countersStarted = true;
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) startCounters(); });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ---- Home Slider (no-op placeholder for event slider) ----
function initHomeSlider() {
  countersStarted = false; // reset for re-render
  initCounters();
}

// ---- Gallery / Lightbox ----
function openLightbox(src, label) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  if (lb && img) {
    img.src = src;
    img.alt = label;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox(e) {
  if (e.target === document.getElementById('lightbox')) closeLightboxBtn();
}

function closeLightboxBtn() {
  document.getElementById('lightbox')?.classList.remove('open');
  document.body.style.overflow = '';
}

function initLightbox() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightboxBtn();
  });
}

function initGallery() { /* Gallery items use onclick directly */ }
