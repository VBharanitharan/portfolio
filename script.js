// ====================================================
//  BHARANITHARAN V — PORTFOLIO SCRIPTS
//  Fixed: EmailJS contact form, smooth animations
// ====================================================

// ---- EmailJS CONFIG ----
// SETUP STEPS (free, 200 emails/month):
// 1. Go to https://www.emailjs.com and sign up free
// 2. Add a Gmail Email Service → copy the Service ID
// 3. Create an Email Template → copy the Template ID
//    Template variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Account > API Keys → copy your Public Key
// 5. Replace the three values below with your own:
const EMAILJS_SERVICE_ID  = 'service_2v4m8d8';
const EMAILJS_TEMPLATE_ID = 'template_upu7d6r';
const EMAILJS_PUBLIC_KEY  = 'IZPxT_sKJ-kSkkbmw';

// ---- LOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1100);
});

// ---- CUSTOM CURSOR (smooth RAF follower) ----
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .btn, .project-card, .cert-card, .skill-tag').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform    = 'translate(-50%,-50%) scale(2.2)';
    follower.style.transform  = 'translate(-50%,-50%) scale(1.6)';
    follower.style.borderColor = 'var(--accent3)';
    follower.style.opacity    = '0.4';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform    = 'translate(-50%,-50%) scale(1)';
    follower.style.transform  = 'translate(-50%,-50%) scale(1)';
    follower.style.borderColor = 'var(--accent)';
    follower.style.opacity    = '0.6';
  });
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ---- TYPING ANIMATION ----
const roles = [
  'Full Stack Developer',
  'Frontend Developer',
  'React Developer',
  'UI/UX Enthusiast',
  'Java Programmer',
  'CSE Student @ RMK College',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function typeWriter() {
  const current = roles[roleIndex];
  if (!isDeleting) {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, isDeleting ? 45 : 85);
}
setTimeout(typeWriter, 1400);

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('revealed');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ---- SKILL BARS ----
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach((bar, i) => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 150 + i * 100);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(el => barObserver.observe(el));

// ---- SCROLL TO TOP ----
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- ACTIVE NAV LINK ----
const sections    = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinksAll.forEach(l => l.classList.remove('active'));
      const active = document.querySelector('.nav-link[href="#' + entry.target.id + '"]');
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => navObserver.observe(s));

// ---- CONTACT FORM — EmailJS with mailto fallback ----
(function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
})();

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const status  = document.getElementById('form-status');
  const btn     = document.getElementById('send-btn');

  if (!name || !email || !subject || !message) {
    showStatus(status, 'Please fill in all fields.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showStatus(status, 'Please enter a valid email address.', 'error');
    return;
  }

  const notConfigured =
    EMAILJS_SERVICE_ID  === 'YOUR_SERVICE_ID'  ||
    EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
    EMAILJS_PUBLIC_KEY  === 'YOUR_PUBLIC_KEY';

  if (notConfigured) {
    // Fallback: open system mail client
    const body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
    window.location.href =
      'mailto:bharanitharanv2007@gmail.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body='    + encodeURIComponent(body);
    showStatus(status, 'Your email client has been opened. Please send the email from there.', 'success');
    this.reset();
    return;
  }

  // EmailJS send
  btn.innerHTML = '<span>Sending</span> <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled  = true;
  showStatus(status, 'Sending your message...', 'loading');

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name:  name,
    from_email: email,
    subject:    subject,
    message:    message,
  })
  .then(() => {
    showStatus(status, 'Message sent successfully. I will get back to you soon.', 'success');
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    btn.disabled  = false;
    this.reset();
  })
  .catch((err) => {
    console.error('EmailJS error:', err);
    showStatus(status, 'Could not send. Email me directly at bharanitharanv2007@gmail.com', 'error');
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    btn.disabled  = false;
  });
});

function showStatus(el, text, type) {
  el.textContent   = text;
  el.className     = 'form-status ' + type;
  el.style.display = 'block';
  if (type === 'success') {
    setTimeout(() => { el.style.display = 'none'; }, 6000);
  }
}

// ---- 3D TILT ON PROJECT CARDS ----
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const tiltX = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * 6;
    const tiltY = ((rect.width / 2 - (e.clientX - rect.left)) / (rect.width / 2)) * 6;
    card.style.transition = 'transform 0.1s ease';
    card.style.transform  = 'translateY(-8px) perspective(700px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    card.style.transform  = '';
  });
});

// ---- COUNTER ANIMATION ----
function animateCounter(el, target) {
  let current = 0;
  const step  = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + (target < 100 ? '+' : '');
      clearInterval(timer);
      return;
    }
    el.textContent = Math.floor(current) + '+';
  }, 24);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        const val = parseInt(num.textContent);
        if (!isNaN(val) && val < 1000) animateCounter(num, val);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const statsSection = document.querySelector('.about-stats');
if (statsSection) counterObserver.observe(statsSection);

// ---- STAGGERED CERT CARDS ----
const certObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.cert-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('revealed'), i * 80);
      });
      certObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const certsGrid = document.querySelector('.certs-grid');
if (certsGrid) certObserver.observe(certsGrid);

// ---- STAGGERED PROJECT CARDS ----
const projObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.project-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('revealed'), i * 110);
      });
      projObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const projGrid = document.querySelector('.projects-grid');
if (projGrid) projObserver.observe(projGrid);

// ---- SMOOTH PARALLAX ORBS (throttled) ----
let lastOrbTime = 0;
window.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastOrbTime < 30) return;
  lastOrbTime = now;
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  const o1 = document.querySelector('.orb1');
  const o2 = document.querySelector('.orb2');
  const o3 = document.querySelector('.orb3');
  if (o1) o1.style.transform = 'translate(' + (x * 22) + 'px,' + (y * 22) + 'px)';
  if (o2) o2.style.transform = 'translate(' + (-x * 18) + 'px,' + (-y * 18) + 'px)';
  if (o3) o3.style.transform = 'translate(' + (x * 12) + 'px,' + (y * 12) + 'px)';
}, { passive: true });

// ---- SECTION LABEL ANIMATED LINE ----
document.querySelectorAll('.section-label').forEach(label => {
  const bar = document.createElement('span');
  bar.classList.add('label-line');
  label.appendChild(bar);
});

// ---- NAV ACTIVE STYLE + LABEL LINE STYLE ----
const dynStyle = document.createElement('style');
dynStyle.textContent = [
  '.nav-link.active { color: var(--accent) !important; }',
  '.nav-link.active::after { width: 100% !important; }',
  '.label-line {',
  '  display: inline-block; width: 0; height: 1px;',
  '  background: var(--accent); margin-left: 10px;',
  '  vertical-align: middle;',
  '  transition: width 0.7s cubic-bezier(0.4,0,0.2,1) 0.2s;',
  '}',
  '.revealed .label-line { width: 44px; }',
].join('\n');
document.head.appendChild(dynStyle);
