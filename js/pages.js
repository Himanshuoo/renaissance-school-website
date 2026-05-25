// ============================================================
// RENAISSANCE SCHOOL — PAGES.JS
// All inner page HTML templates + form logic
// ============================================================

// ============================================================
// ABOUT PAGE
// ============================================================

function getAboutPage() {
  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-school"></i> About Us</div>
      <h1>Our Story &amp; Mission</h1>
      <p>Discover the history, values, and vision that make Renaissance Higher Secondary School a premier institution in Manipur.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a>
        <span>›</span>
        <span class="current">About Us</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="grid-2" style="align-items:center;gap:60px;">
        <div class="animate-left">
          <div class="section-badge"><i class="fa-solid fa-history"></i> Our Story</div>
          <h2 class="mt-16">Established With a <span class="highlight">Dream</span></h2>
          <div class="section-divider" style="justify-content:flex-start;margin:16px 0;">
            <div class="line"></div><div class="dot"></div>
          </div>
          <p>Renaissance Higher Secondary School was founded with a singular dream — to provide quality, affordable, and holistic science education to the youth of Manipur. Located in Lamding, NH-02, Thoubal District, we serve students from across the region.</p>
          <p class="mt-16">Affiliated to the Council of Higher Secondary Education, Manipur (Affiliation No. PHS/160/2025), we offer Science stream for Classes XI &amp; XII with integrated coaching for NEET, JEE, and CUET.</p>
          <p class="mt-16">Our tagline says it all: <strong style="color:var(--primary);">"Where Dreams Take Flight!"</strong> — and we mean every word.</p>
          <div style="display:flex;gap:20px;margin-top:32px;flex-wrap:wrap;">
            <div style="text-align:center;padding:20px;background:var(--bg-secondary);border-radius:var(--radius-lg);min-width:100px;">
              <div style="font-family:var(--font-display);font-size:2rem;font-weight:800;color:var(--primary);">20+</div>
              <div style="font-size:0.82rem;color:var(--text-muted);">Years Est.</div>
            </div>
            <div style="text-align:center;padding:20px;background:var(--bg-secondary);border-radius:var(--radius-lg);min-width:100px;">
              <div style="font-family:var(--font-display);font-size:2rem;font-weight:800;color:var(--gold-dark);">500+</div>
              <div style="font-size:0.82rem;color:var(--text-muted);">Students</div>
            </div>
            <div style="text-align:center;padding:20px;background:var(--bg-secondary);border-radius:var(--radius-lg);min-width:100px;">
              <div style="font-family:var(--font-display);font-size:2rem;font-weight:800;color:var(--emerald-dark);">95%</div>
              <div style="font-size:0.82rem;color:var(--text-muted);">Results</div>
            </div>
          </div>
        </div>
        <div class="animate-right">
          <img src="images/hero_banner.png" alt="School Campus" style="border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:var(--bg-secondary);">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-eye"></i> Vision & Mission</div>
        <h2 class="section-title">What We <span class="highlight">Stand For</span></h2>
      </div>
      <div class="vision-mission-grid animate-on-scroll">
        <div class="vm-card vision">
          <span class="vm-icon">🌟</span>
          <h3>Our Vision</h3>
          <p>To be the leading higher secondary institution in northeast India, renowned for academic excellence, character development, and producing future leaders who positively impact society.</p>
        </div>
        <div class="vm-card mission">
          <span class="vm-icon">🎯</span>
          <h3>Our Mission</h3>
          <p>To provide quality, accessible science education through dedicated teaching, modern infrastructure, and holistic programs — preparing every student not just for exams, but for life's challenges.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-building"></i> Campus Features</div>
        <h2 class="section-title">World-Class <span class="highlight">Facilities</span></h2>
      </div>
      <div class="grid-2" style="gap:60px;align-items:start;">
        <div class="animate-left">
          ${[
            { icon: 'fa-wifi', title: 'Wi-Fi Campus', desc: 'High-speed internet available throughout the campus for digital learning.' },
            { icon: 'fa-desktop', title: 'Digital Smart Classrooms', desc: 'Interactive digital boards and projectors in every classroom.' },
            { icon: 'fa-video', title: '24×7 CCTV Surveillance', desc: 'Complete campus monitoring for a safe and secure environment.' },
            { icon: 'fa-book', title: 'Well-Curated Library', desc: 'Rich collection of textbooks, reference books, journals and digital resources.' },
            { icon: 'fa-flask', title: 'Science Laboratories', desc: 'Fully equipped physics, chemistry and biology labs with modern instruments.' },
            { icon: 'fa-person-chalkboard', title: 'Skilled Educators', desc: 'Experienced and dedicated faculty bringing excellence in teaching.' },
          ].map(f => `
            <div class="campus-feature">
              <div class="campus-feature-icon"><i class="fa-solid ${f.icon}"></i></div>
              <div class="campus-feature-text">
                <h4>${f.title}</h4>
                <p>${f.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="animate-right">
          <img src="images/gallery1.png" alt="Smart Classroom" style="border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);margin-bottom:16px;">
          <img src="images/gallery2.png" alt="Science Lab" style="border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// ADMISSIONS PAGE
// ============================================================

function getAdmissionsPage() {
  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-graduation-cap"></i> Admissions</div>
      <h1>Join Renaissance HSS</h1>
      <p>Admission Open for Class XI Science — 2026–27 Session. Applications are now being accepted.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Admissions</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <!-- Admission Banner -->
      <div class="announcement-banner animate-on-scroll" style="margin-bottom:60px;">
        <div class="announcement-tag">📢 ADMISSION OPEN</div>
        <h2 class="announcement-title">Class XI Science — 2026–27 Session</h2>
        <p style="color:var(--text-secondary);margin-bottom:20px;">
          Seats are limited. Apply today to secure your place at Manipur's rising school of excellence.
        </p>
        <div class="coaching-tags">
          <span class="coaching-tag">PCB Stream</span>
          <span class="coaching-tag">PCM Stream</span>
          <span class="coaching-tag" style="background:var(--emerald-dark);">FREE NEET Coaching</span>
          <span class="coaching-tag" style="background:var(--accent-red);">FREE JEE Coaching</span>
          <span class="coaching-tag" style="background:var(--gold-dark);color:var(--primary-dark);">FREE CUET Coaching</span>
        </div>
      </div>

      <div class="grid-2" style="align-items:start;gap:60px;">
        <!-- Application Form -->
        <div class="animate-left">
          <h3 style="margin-bottom:8px;">Online Admission Form</h3>
          <p style="margin-bottom:28px;">Fill out the form below and we will contact you within 24 hours.</p>
          <form id="admission-form" onsubmit="submitAdmissionForm(event)" style="background:var(--bg-card);padding:36px;border-radius:var(--radius-xl);box-shadow:var(--shadow-lg);border:1px solid var(--border);">
            <div class="form-group">
              <label class="form-label">Student's Full Name *</label>
              <input class="form-control" type="text" id="adm-name" placeholder="Enter full name" required>
            </div>
            <div class="grid-2" style="gap:16px;">
              <div class="form-group">
                <label class="form-label">Date of Birth *</label>
                <input class="form-control" type="date" id="adm-dob" required>
              </div>
              <div class="form-group">
                <label class="form-label">Gender *</label>
                <select class="form-control" id="adm-gender" required>
                  <option value="">Select</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Stream Preference *</label>
              <select class="form-control" id="adm-stream" required>
                <option value="">Select Stream</option>
                <option>PCB (Physics, Chemistry, Biology)</option>
                <option>PCM (Physics, Chemistry, Mathematics)</option>
                <option>PCMB (All Four)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Class X Percentage/CGPA *</label>
              <input class="form-control" type="text" id="adm-marks" placeholder="e.g. 85% or 8.5 CGPA" required>
            </div>
            <div class="form-group">
              <label class="form-label">Parent/Guardian Name *</label>
              <input class="form-control" type="text" id="adm-parent" placeholder="Parent's full name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Mobile Number *</label>
              <input class="form-control" type="tel" id="adm-phone" placeholder="+91 XXXXXXXXXX" required>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="form-control" type="email" id="adm-email" placeholder="email@example.com">
            </div>
            <div class="form-group">
              <label class="form-label">Home Address *</label>
              <textarea class="form-control" id="adm-address" placeholder="Full residential address" required rows="3"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Coaching Interest (Free)</label>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;">
                ${['NEET','JEE','CUET','Spoken English','All Programs'].map(c => `
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:0.88rem;color:var(--text-secondary);">
                    <input type="checkbox" value="${c}" style="accent-color:var(--primary);"> ${c}
                  </label>
                `).join('')}
              </div>
            </div>
            <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center;margin-top:8px;">
              <i class="fa-solid fa-paper-plane"></i> Submit Application
            </button>
          </form>
        </div>

        <!-- Process Steps + Info -->
        <div class="animate-right">
          <h3 style="margin-bottom:24px;">Admission Process</h3>
          <div class="admission-steps">
            ${[
              { n:1, title:'Submit Application', desc:'Fill the online form or visit the school office to collect and submit the physical form.' },
              { n:2, title:'Document Verification', desc:'Bring Class X marksheet, transfer certificate, birth certificate, and passport photos.' },
              { n:3, title:'Interaction / Interview', desc:'A brief interaction with the principal or faculty to understand the student\'s interests and goals.' },
              { n:4, title:'Fee Payment', desc:'Pay the admission fee at the school office. Receipts will be provided.' },
              { n:5, title:'Admission Confirmed', desc:'Receive your admit card, schedule, and welcome kit. Classes begin June 2026!' },
            ].map(s => `
              <div class="admission-step">
                <div class="step-number">${s.n}</div>
                <div class="step-content">
                  <h4>${s.title}</h4>
                  <p>${s.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div style="background:var(--bg-secondary);border-radius:var(--radius-xl);padding:28px;margin-top:32px;border:1px solid var(--border);">
            <h4 style="margin-bottom:16px;"><i class="fa-solid fa-file-lines" style="color:var(--primary);margin-right:8px;"></i>Documents Required</h4>
            <ul style="list-style:none;">
              ${['Class X Marksheet (original + copy)','Transfer/Migration Certificate','Birth Certificate','2 Passport-size Photographs','Aadhar Card (student & parent)','Character Certificate from previous school'].map(d => `
                <li style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.9rem;color:var(--text-secondary);">
                  <i class="fa-solid fa-check" style="color:var(--emerald);"></i>${d}
                </li>
              `).join('')}
            </ul>
            <button onclick="downloadProspectus()" class="btn btn-outline mt-24" style="width:100%;justify-content:center;">
              <i class="fa-solid fa-download"></i> Download Prospectus
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// ACADEMICS PAGE
// ============================================================

function getAcademicsPage() {
  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-book-open"></i> Academics</div>
      <h1>Academic Excellence</h1>
      <p>A comprehensive Science curriculum with free integrated coaching for competitive exams.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Academics</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-flask"></i> Science Streams</div>
        <h2 class="section-title">Our Academic <span class="highlight">Programs</span></h2>
      </div>

      <div class="grid-2" style="gap:32px;margin-bottom:60px;">
        ${[
          { title:'Class XI Science', icon:'🔬', color:'var(--primary)', subjects:['Physics','Chemistry','Biology / Mathematics','English','Environmental Education'], features:['Council of Higher Secondary Education, Manipur','Free NEET/JEE/CUET Foundation','Smart classroom teaching','Regular assessments & mock tests','Career counselling sessions'] },
          { title:'Class XII Science', icon:'⚗️', color:'var(--emerald-dark)', subjects:['Physics','Chemistry','Biology / Mathematics','English','Environmental Science'], features:['CHSE Manipur Board Exams','Crash course for NEET/JEE','Full-length mock board exams','Individual doubt-clearing sessions','University & college guidance'] },
        ].map(p => `
          <div class="card animate-on-scroll">
            <div style="background:${p.color};padding:28px 24px 20px;">
              <div style="font-size:2.5rem;margin-bottom:12px;">${p.icon}</div>
              <h3 style="color:#fff;">${p.title}</h3>
            </div>
            <div class="card-body">
              <h4 style="margin-bottom:12px;font-size:0.88rem;letter-spacing:0.05em;text-transform:uppercase;color:var(--text-muted);">Subjects</h4>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">
                ${p.subjects.map(s => `<span class="badge badge-primary">${s}</span>`).join('')}
              </div>
              <h4 style="margin-bottom:12px;font-size:0.88rem;letter-spacing:0.05em;text-transform:uppercase;color:var(--text-muted);">Highlights</h4>
              ${p.features.map(f => `
                <div class="program-feature"><i class="fa-solid fa-check"></i>${f}</div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Free Coaching Section -->
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-trophy"></i> Free Coaching</div>
        <h2 class="section-title">Integrated <span class="highlight">Coaching Programs</span></h2>
        <p class="section-subtitle">Available to ALL enrolled students at absolutely no extra cost.</p>
      </div>

      <div class="grid-4">
        ${[
          { icon:'🩺', name:'NEET', desc:'National Eligibility cum Entrance Test for MBBS & medical courses. Biology-focused foundation.', color:'#ef4444' },
          { icon:'⚡', name:'JEE', desc:'Joint Entrance Examination for IITs & NITs. Physics & Math intensive preparation.', color:'#3b82f6' },
          { icon:'🎓', name:'CUET', desc:'Common University Entrance Test for central university admissions across India.', color:'#8b5cf6' },
          { icon:'🗣️', name:'Spoken English', desc:'Build confidence in English communication for professional and academic life.', color:'#22c55e' },
        ].map(c => `
          <div class="feature-card animate-on-scroll" style="border-top:4px solid ${c.color};">
            <div style="font-size:2.5rem;margin-bottom:16px;">${c.icon}</div>
            <h3 style="font-size:1.1rem;color:${c.color};margin-bottom:10px;">${c.name}</h3>
            <p style="font-size:0.88rem;">${c.desc}</p>
            <div class="mt-16" style="background:rgba(0,0,0,0.04);border-radius:var(--radius-md);padding:10px;font-size:0.8rem;font-weight:700;color:${c.color};">
              FREE for all students
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Teaching Methodology -->
      <div class="section-header animate-on-scroll mt-48" style="margin-top:80px;">
        <div class="section-badge"><i class="fa-solid fa-chalkboard-teacher"></i> Methodology</div>
        <h2 class="section-title">How We <span class="highlight">Teach</span></h2>
      </div>

      <div class="grid-3">
        ${[
          { icon:'fa-desktop', title:'Smart Board Teaching', desc:'Interactive digital boards make complex concepts easy to understand visually.' },
          { icon:'fa-flask', title:'Practical Lab Sessions', desc:'Hands-on lab work to reinforce theoretical knowledge through real experiments.' },
          { icon:'fa-clipboard-check', title:'Regular Assessments', desc:'Weekly quizzes, monthly tests, and mock exams keep students prepared always.' },
          { icon:'fa-users', title:'Doubt-Clearing Classes', desc:'Dedicated sessions to clear individual doubts after regular school hours.' },
          { icon:'fa-laptop', title:'Digital Resources', desc:'Access to recorded lessons, PDFs, and online study materials 24/7.' },
          { icon:'fa-chart-line', title:'Progress Tracking', desc:'Parents are regularly updated about their child\'s academic performance.' },
        ].map(m => `
          <div class="feature-card animate-on-scroll">
            <div class="feature-icon"><i class="fa-solid ${m.icon}"></i></div>
            <h3 style="font-size:1rem;margin-bottom:8px;">${m.title}</h3>
            <p style="font-size:0.88rem;">${m.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// FACULTY PAGE
// ============================================================

function getFacultyPage() {
  const faculty = [
    { name:'Dr. Arun K. Sharma', role:'Principal & Physics', qual:'M.Sc. Physics, Ph.D., B.Ed.', initials:'AS' },
    { name:'Mrs. Sunita Devi', role:'Chemistry', qual:'M.Sc. Chemistry, B.Ed.', initials:'SD' },
    { name:'Mr. Rajesh Singh', role:'Biology', qual:'M.Sc. Zoology, B.Ed.', initials:'RS' },
    { name:'Mrs. Priya Meitei', role:'Mathematics', qual:'M.Sc. Mathematics, B.Ed.', initials:'PM' },
    { name:'Mr. Tomba Laishram', role:'English', qual:'M.A. English, B.Ed.', initials:'TL' },
    { name:'Mrs. Leima Chanu', role:'Environmental Science', qual:'M.Sc. Environment, B.Ed.', initials:'LC' },
    { name:'Mr. Ibomcha Singh', role:'NEET/JEE Coaching', qual:'B.Tech, NEET Expert 10+ yrs', initials:'IS' },
    { name:'Ms. Anjali Sharma', role:'Spoken English Trainer', qual:'M.A. English, CELTA Certified', initials:'AJ' },
  ];

  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-chalkboard-user"></i> Faculty</div>
      <h1>Our Expert Faculty</h1>
      <p>Experienced, passionate, and dedicated educators who inspire students every single day.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Faculty</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-users"></i> Meet The Team</div>
        <h2 class="section-title">The People Behind <span class="highlight">Your Success</span></h2>
        <p class="section-subtitle">Our faculty members are not just teachers — they are mentors, guides, and inspiration for every student.</p>
      </div>

      <div class="grid-4">
        ${faculty.map((f, i) => `
          <div class="faculty-card animate-on-scroll delay-${(i % 4) + 1}">
            <div class="faculty-img-wrap">
              <div class="faculty-initials">${f.initials}</div>
              <span class="faculty-subject-badge">${f.role.split(' ')[0]}</span>
            </div>
            <div class="faculty-info">
              <div class="faculty-name">${f.name}</div>
              <div class="faculty-role">${f.role}</div>
              <div class="faculty-qual">${f.qual}</div>
              <div style="display:flex;gap:8px;margin-top:12px;justify-content:center;">
                <a href="#" style="color:var(--text-muted);font-size:0.9rem;"><i class="fa-brands fa-linkedin-in"></i></a>
                <a href="mailto:" style="color:var(--text-muted);font-size:0.9rem;"><i class="fa-solid fa-envelope"></i></a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="text-align:center;margin-top:60px;padding:44px;background:var(--bg-secondary);border-radius:var(--radius-xl);border:1px solid var(--border);">
        <h3 style="margin-bottom:12px;">Want to Join Our Faculty?</h3>
        <p style="max-width:500px;margin:0 auto 24px;">We are always looking for passionate educators to join our team.</p>
        <a class="btn btn-primary" data-page="careers" href="#">
          <i class="fa-solid fa-briefcase"></i> View Career Openings
        </a>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// GALLERY PAGE
// ============================================================

function getGalleryPage() {
  const items = [
    { img: 'hero_banner.png',   label: 'School Campus', cat: 'Campus' },
    { img: 'gallery1.png',      label: 'Smart Classroom', cat: 'Facilities' },
    { img: 'gallery2.png',      label: 'Science Lab', cat: 'Facilities' },
    { img: 'gallery3.png',      label: 'School Library', cat: 'Facilities' },
    { img: 'gallery4.png',      label: 'Cultural Event', cat: 'Events' },
    { img: 'gallery2.png',      label: 'Practical Session', cat: 'Academic' },
    { img: 'gallery3.png',      label: 'Reading Room', cat: 'Facilities' },
    { img: 'gallery1.png',      label: 'Digital Learning', cat: 'Academic' },
    { img: 'gallery4.png',      label: 'Annual Day', cat: 'Events' },
  ];

  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-images"></i> Gallery</div>
      <h1>Campus Gallery</h1>
      <p>A visual tour of our beautiful campus, modern facilities, and vibrant school life.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Gallery</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:40px;">
        ${['All','Campus','Facilities','Academic','Events'].map(cat => `
          <button class="btn btn-sm ${cat === 'All' ? 'btn-primary' : 'btn-outline'}" 
                  onclick="filterGallery('${cat}', this)">${cat}</button>
        `).join('')}
      </div>

      <div class="gallery-grid" id="gallery-grid">
        ${items.map((item, i) => `
          <div class="gallery-item animate-on-scroll delay-${(i % 3)+1}" 
               data-cat="${item.cat}"
               onclick="openLightbox('images/${item.img}','${item.label}')">
            <img src="images/${item.img}" alt="${item.label}" loading="lazy">
            <div class="gallery-overlay">
              <div style="display:flex;justify-content:space-between;align-items:flex-end;width:100%;">
                <div class="gallery-overlay-text">${item.label}</div>
                <span style="background:rgba(255,255,255,0.15);border-radius:20px;padding:3px 10px;font-size:0.72rem;color:rgba(255,255,255,0.8);">${item.cat}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <div class="lightbox" id="lightbox" onclick="closeLightbox(event)">
    <img id="lightbox-img" src="" alt="">
    <button class="lightbox-close" onclick="closeLightboxBtn()"><i class="fa-solid fa-xmark"></i></button>
  </div>
  `;
}

function filterGallery(cat, btn) {
  document.querySelectorAll('#gallery-grid .gallery-item').forEach(el => {
    const show = cat === 'All' || el.dataset.cat === cat;
    el.style.display = show ? 'block' : 'none';
  });
  document.querySelectorAll('.btn').forEach(b => {
    if (['All','Campus','Facilities','Academic','Events'].some(c => b.textContent.trim() === c)) {
      b.className = 'btn btn-sm btn-outline';
    }
  });
  if (btn) btn.className = 'btn btn-sm btn-primary';
}

// ============================================================
// EVENTS PAGE
// ============================================================

function getEventsPage() {
  const events = [
    { day:'26', month:'Mar 2026', tag:'Coaching', title:'Free Coaching Classes Begin', desc:'All enrolled Class XI students can join free coaching for NEET, JEE, CUET and Spoken English starting today.', venue:'Main Campus', time:'9:00 AM', type:'new' },
    { day:'01', month:'Jun 2026', tag:'Admission', title:'Class XI Admission Deadline 2026–27', desc:'Last date to submit completed application forms for Class XI Science admission for the 2026–27 session.', venue:'Admin Office', time:'4:00 PM', type:'important' },
    { day:'15', month:'Jun 2026', tag:'Academic', title:'New Academic Session Begins', desc:'The 2026–27 academic session officially begins. All new students must report by 8:00 AM with uniforms.', venue:'School Campus', time:'8:00 AM', type:'' },
    { day:'20', month:'Jun 2026', tag:'Event', title:'Annual Science Exhibition', desc:'Students showcase their science projects and experiments. Parents and guests are warmly invited to attend.', venue:'School Auditorium', time:'10:00 AM', type:'' },
    { day:'05', month:'Jul 2026', tag:'Exam', title:'First Internal Assessment — Science', desc:'First internal assessment covering topics from the first month of the 2026–27 session.', venue:'Examination Hall', time:'9:00 AM', type:'' },
    { day:'15', month:'Aug 2026', tag:'Event', title:'Independence Day Celebration', desc:'Join us as we celebrate India\'s Independence Day with flag hoisting, cultural programs and special addresses.', venue:'School Ground', time:'8:00 AM', type:'' },
  ];

  const notices = [
    { icon:'fa-bullhorn', type:'important', date:'20 May 2026', title:'Admission Form Available at School Office', desc:'Physical admission forms for Class XI Science 2026–27 are now available at the school admin office.' },
    { icon:'fa-star', type:'new', date:'18 May 2026', title:'Free Coaching Enrollment Open', desc:'Students can now register separately for free NEET, JEE, and CUET coaching programs.' },
    { icon:'fa-calendar', type:'', date:'15 May 2026', title:'Academic Calendar 2026–27 Released', desc:'The official academic calendar for the upcoming session is now available at the office.' },
    { icon:'fa-trophy', type:'', date:'10 May 2026', title:'Board Results: 95% Pass Rate Achieved', desc:'Congratulations to all Class XII students! Renaissance HSS achieves 95% board pass rate.' },
    { icon:'fa-info-circle', type:'', date:'01 May 2026', title:'School Reopens After Summer Break', desc:'School resumes on 1st June 2026 for all students. New session orientation on the same day.' },
  ];

  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-calendar-days"></i> Events & News</div>
      <h1>Latest Events & Notices</h1>
      <p>Stay updated with upcoming school events, notices, and important announcements.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Events & News</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="grid-2" style="gap:60px;align-items:start;">
        <!-- Events -->
        <div>
          <h3 style="margin-bottom:24px;display:flex;align-items:center;gap:10px;">
            <i class="fa-solid fa-calendar" style="color:var(--primary);"></i> Upcoming Events
          </h3>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${events.map(e => `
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
                  <p style="font-size:0.82rem;color:var(--text-muted);margin:6px 0;">${e.desc}</p>
                  <div class="event-meta">
                    <i class="fa-regular fa-clock"></i>${e.time}
                    <span style="margin:0 6px;">·</span>
                    <i class="fa-solid fa-location-dot"></i>${e.venue}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Notice Board -->
        <div>
          <h3 style="margin-bottom:24px;display:flex;align-items:center;gap:10px;">
            <i class="fa-solid fa-bulletin-board" style="color:var(--gold-dark);"></i> Notice Board
          </h3>
          ${notices.map(n => `
            <div class="notice-card ${n.type}">
              <i class="fa-solid ${n.icon} notice-icon"></i>
              <div>
                <div class="notice-date">${n.date}</div>
                <div class="notice-title">${n.title}</div>
                <p class="notice-desc">${n.desc}</p>
              </div>
            </div>
          `).join('')}

          <!-- Newsletter Signup -->
          <div style="background:linear-gradient(135deg,var(--primary),var(--primary-light));border-radius:var(--radius-xl);padding:28px;margin-top:24px;text-align:center;">
            <h4 style="color:#fff;margin-bottom:8px;"><i class="fa-solid fa-bell" style="margin-right:8px;"></i>Get Notified</h4>
            <p style="color:rgba(255,255,255,0.75);font-size:0.88rem;margin-bottom:16px;">Subscribe to receive notices and updates directly in your inbox.</p>
            <div style="display:flex;gap:8px;">
              <input id="events-email" type="email" placeholder="Your email" style="flex:1;padding:10px 14px;border-radius:var(--radius-md);border:none;background:rgba(255,255,255,0.1);color:#fff;outline:none;font-size:0.85rem;">
              <button onclick="subscribeEvents()" style="padding:10px 16px;background:var(--gold);color:var(--primary-dark);border:none;border-radius:var(--radius-md);font-weight:700;cursor:pointer;">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// CONTACT PAGE
// ============================================================

function getContactPage() {
  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-envelope"></i> Contact Us</div>
      <h1>Get in Touch</h1>
      <p>Have questions? We'd love to hear from you. Reach out to us anytime.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Contact</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <!-- Info -->
        <div class="contact-info-card animate-left">
          <h2 class="contact-info-title">Contact Information</h2>
          <p class="contact-info-sub">We're here Monday to Saturday, 8 AM – 5 PM</p>

          ${[
            { icon:'fa-location-dot', label:'Address', value:'Lamding, Near Khongjom War Memorial,<br>NH-02, Thoubal District, Manipur' },
            { icon:'fa-phone', label:'Phone', value:'<a href="tel:+917005153856" style="color:rgba(255,255,255,0.8);">+91 7005153856</a>' },
            { icon:'fa-envelope', label:'Email', value:'<a href="mailto:renaissancefoundation11@gmail.com" style="color:rgba(255,255,255,0.8);">renaissancefoundation11@gmail.com</a>' },
            { icon:'fa-clock', label:'Office Hours', value:'Mon–Sat: 8:00 AM – 5:00 PM' },
          ].map(c => `
            <div class="contact-detail">
              <div class="contact-detail-icon"><i class="fa-solid ${c.icon}"></i></div>
              <div class="contact-detail-text">
                <strong>${c.label}</strong>
                <span>${c.value}</span>
              </div>
            </div>
          `).join('')}

          <div style="display:flex;gap:10px;margin-top:8px;">
            <a class="social-link" href="https://wa.me/917005153856" target="_blank" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
            <a class="social-link" href="#" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a class="social-link" href="#" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a class="social-link" href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>

          <div class="map-embed">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56820.67!2d93.9!3d24.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDMwJzAwLjAiTiA5M8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000"
              allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>

        <!-- Form -->
        <div class="animate-right">
          <div style="background:var(--bg-card);border-radius:var(--radius-xl);padding:44px;box-shadow:var(--shadow-lg);border:1px solid var(--border);">
            <h3 style="margin-bottom:8px;">Send Us a Message</h3>
            <p style="margin-bottom:28px;">Fill the form and we'll respond within 24 hours.</p>
            <form id="contact-form" onsubmit="submitContactForm(event)">
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label class="form-label">Your Name *</label>
                  <input class="form-control" type="text" id="cnt-name" placeholder="Full name" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Phone Number</label>
                  <input class="form-control" type="tel" id="cnt-phone" placeholder="+91 XXXXXXXXXX">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Email Address *</label>
                <input class="form-control" type="email" id="cnt-email" placeholder="email@example.com" required>
              </div>
              <div class="form-group">
                <label class="form-label">Subject *</label>
                <select class="form-control" id="cnt-subject" required>
                  <option value="">Select a subject</option>
                  <option>Admission Enquiry</option>
                  <option>Fee Structure</option>
                  <option>Campus Visit</option>
                  <option>Free Coaching Information</option>
                  <option>Faculty Information</option>
                  <option>Other</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Your Message *</label>
                <textarea class="form-control" id="cnt-message" placeholder="Write your message here..." required rows="5"></textarea>
              </div>
              <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center;">
                <i class="fa-solid fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// STUDENT PORTAL PAGE
// ============================================================

function getPortalPage() {
  return `
  <div class="login-wrap">
    <div class="login-card animate-on-scroll">
      <div class="login-logo"><i class="fa-solid fa-graduation-cap"></i></div>
      <h2>Student Portal</h2>
      <p>Access your results, timetable, notices, and study materials.</p>

      <form id="login-form" onsubmit="submitLogin(event)">
        <div class="form-group" style="text-align:left;">
          <label class="form-label">Student ID / Roll No *</label>
          <input class="form-control" type="text" id="login-id" placeholder="Enter your student ID" required>
        </div>
        <div class="form-group" style="text-align:left;">
          <label class="form-label">Password *</label>
          <div style="position:relative;">
            <input class="form-control" type="password" id="login-pass" placeholder="Enter your password" required style="padding-right:44px;">
            <button type="button" onclick="togglePassword()" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1rem;">
              <i class="fa-solid fa-eye" id="eye-icon"></i>
            </button>
          </div>
        </div>
        <div style="text-align:right;margin-bottom:20px;">
          <a class="forgot-link" href="#">Forgot Password?</a>
        </div>
        <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center;padding:15px;">
          <i class="fa-solid fa-right-to-bracket"></i> Login to Portal
        </button>
      </form>

      <div style="margin-top:28px;padding-top:24px;border-top:1px solid var(--border);">
        <p style="font-size:0.85rem;margin-bottom:12px;">Don't have an account yet?</p>
        <a class="btn btn-outline" data-page="admissions" href="#" style="width:100%;justify-content:center;">
          <i class="fa-solid fa-user-plus"></i> Apply for Admission
        </a>
      </div>

      <div style="margin-top:20px;padding:16px;background:var(--bg-secondary);border-radius:var(--radius-md);text-align:left;">
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:6px;font-weight:600;">Portal Features:</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${['📋 Results','📅 Timetable','📢 Notices','📚 Study Material','💰 Fee Status'].map(f => `
            <span style="font-size:0.78rem;background:var(--bg-card);border:1px solid var(--border);border-radius:20px;padding:4px 10px;color:var(--text-secondary);">${f}</span>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  `;
}

// ============================================================
// CAREERS PAGE
// ============================================================

function getCareersPage() {
  const jobs = [
    { title:'Physics Teacher', dept:'Science Department', type:'Full-time', exp:'3+ years', qual:'M.Sc. Physics + B.Ed.', deadline:'30 Jun 2026' },
    { title:'Chemistry Teacher', dept:'Science Department', type:'Full-time', exp:'2+ years', qual:'M.Sc. Chemistry + B.Ed.', deadline:'30 Jun 2026' },
    { title:'NEET/JEE Coaching Faculty', dept:'Coaching Division', type:'Full-time', exp:'5+ years', qual:'B.Tech / M.Sc.', deadline:'31 May 2026' },
    { title:'English Teacher', dept:'Language Department', type:'Full-time', exp:'2+ years', qual:'M.A. English + B.Ed.', deadline:'15 Jun 2026' },
    { title:'Lab Assistant — Science', dept:'Laboratory', type:'Part-time', exp:'1+ year', qual:'B.Sc. relevant field', deadline:'15 Jun 2026' },
    { title:'Administrative Officer', dept:'Administration', type:'Full-time', exp:'3+ years', qual:'Graduate + Computer Skills', deadline:'30 Jun 2026' },
  ];

  return `
  <div class="page-hero">
    <div class="container">
      <div class="page-hero-eyebrow"><i class="fa-solid fa-briefcase"></i> Careers</div>
      <h1>Join Our Team</h1>
      <p>We're looking for passionate educators and professionals to help shape the next generation.</p>
      <div class="breadcrumb">
        <a data-page="home" href="#">Home</a><span>›</span><span class="current">Careers</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      <div class="section-header animate-on-scroll">
        <div class="section-badge"><i class="fa-solid fa-briefcase"></i> Open Positions</div>
        <h2 class="section-title">Current <span class="highlight">Job Openings</span></h2>
        <p class="section-subtitle">Become part of a growing, dedicated team committed to educational excellence.</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;margin-bottom:60px;">
        ${jobs.map((j, i) => `
          <div class="job-card animate-on-scroll">
            <div class="job-info">
              <h4>${j.title}</h4>
              <span class="badge badge-primary">${j.dept}</span>
              <div class="job-meta">
                <div class="job-meta-item"><i class="fa-solid fa-clock"></i>${j.type}</div>
                <div class="job-meta-item"><i class="fa-solid fa-briefcase"></i>${j.exp} experience</div>
                <div class="job-meta-item"><i class="fa-solid fa-graduation-cap"></i>${j.qual}</div>
                <div class="job-meta-item"><i class="fa-solid fa-calendar"></i>Deadline: ${j.deadline}</div>
              </div>
            </div>
            <button class="btn btn-outline btn-sm" onclick="openJobApply('${j.title}')">Apply Now</button>
          </div>
        `).join('')}
      </div>

      <!-- Application Form -->
      <div style="background:var(--bg-card);border-radius:var(--radius-xl);padding:44px;box-shadow:var(--shadow-lg);border:1px solid var(--border);max-width:700px;margin:0 auto;">
        <h3 id="job-apply-title" style="margin-bottom:8px;">Apply for a Position</h3>
        <p style="margin-bottom:28px;">Submit your application and we'll review it within 5 working days.</p>
        <form id="career-form" onsubmit="submitCareerForm(event)">
          <div class="form-group">
            <label class="form-label">Position Applying For *</label>
            <select class="form-control" id="car-position" required>
              <option value="">Select Position</option>
              ${jobs.map(j => `<option>${j.title}</option>`).join('')}
            </select>
          </div>
          <div class="grid-2" style="gap:16px;">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input class="form-control" type="text" id="car-name" placeholder="Your full name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input class="form-control" type="tel" id="car-phone" placeholder="+91 XXXXXXXXXX" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email Address *</label>
            <input class="form-control" type="email" id="car-email" placeholder="email@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Qualifications *</label>
            <input class="form-control" type="text" id="car-qual" placeholder="e.g. M.Sc. Physics, B.Ed." required>
          </div>
          <div class="form-group">
            <label class="form-label">Years of Experience *</label>
            <input class="form-control" type="text" id="car-exp" placeholder="e.g. 3 years" required>
          </div>
          <div class="form-group">
            <label class="form-label">Cover Letter / Message</label>
            <textarea class="form-control" id="car-msg" placeholder="Tell us why you'd be a great fit..." rows="4"></textarea>
          </div>
          <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center;">
            <i class="fa-solid fa-paper-plane"></i> Submit Application
          </button>
        </form>
      </div>
    </div>
  </section>
  `;
}

// ============================================================
// FORM SUBMISSION HANDLERS
// ============================================================

function submitAdmissionForm(e) {
  e.preventDefault();
  showToast('🎉 Application submitted! We will contact you within 24 hours.', 'success', 5000);
  e.target.reset();
}

function submitContactForm(e) {
  e.preventDefault();
  showToast('✅ Message sent! We will reply within 24 hours.', 'success');
  e.target.reset();
}

function submitLogin(e) {
  e.preventDefault();
  showToast('⚠️ Student portal is under development. Please contact the school office.', 'error', 4000);
}

function submitCareerForm(e) {
  e.preventDefault();
  showToast('✅ Application submitted! We will review and contact you within 5 days.', 'success', 5000);
  e.target.reset();
}

function togglePassword() {
  const pass = document.getElementById('login-pass');
  const icon = document.getElementById('eye-icon');
  if (pass.type === 'password') {
    pass.type = 'text';
    icon.className = 'fa-solid fa-eye-slash';
  } else {
    pass.type = 'password';
    icon.className = 'fa-solid fa-eye';
  }
}

function downloadProspectus() {
  showToast('📄 Prospectus download will be available soon. Please contact us directly.', 'info', 4000);
}

function openJobApply(title) {
  const sel = document.getElementById('car-position');
  if (sel) {
    for (let opt of sel.options) {
      if (opt.text === title) { sel.value = opt.value; break; }
    }
  }
  document.getElementById('job-apply-title')?.scrollIntoView({ behavior: 'smooth' });
}

function subscribeEvents() {
  const email = document.getElementById('events-email');
  if (!email?.value || !email.value.includes('@')) {
    showToast('Please enter a valid email address.', 'error'); return;
  }
  showToast('🎉 Subscribed! You will receive event updates.', 'success');
  email.value = '';
}

function initForms() { /* Forms use native onsubmit */ }
