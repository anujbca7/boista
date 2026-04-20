/**
 * TWIXHOTEL — main.js
 * Shared UI: navbar, footer, scroll reveal, utils.
 */

/* ══════════════════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════════════════ */
function renderNavbar() {
  const el = document.getElementById('navbar-placeholder');
  if (!el) return;

  const links = TH.nav.map(item => {
    const isExternal = !item.href.startsWith('#');
    return `<a href="${item.href}" ${isExternal ? '' : 'class="scroll-link"'}>${item.label}</a>`;
  }).join('');

  const mobileLinks = TH.nav.map(item =>
    `<a href="${item.href}">${item.label}</a>`
  ).join('');

  el.innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="container">
        <div class="nav-inner">
          <a href="index.html" class="nav-logo">
            <img class="nav-logo-img" src="assets/img/logo.png" alt="TwiXHotel"
              onerror="this.style.display='none'">
          </a>
          <div class="nav-links">${links}</div>
          <div class="nav-right">
            <button class="nav-lang" onclick="toggleLangMenu(this)">
     <i class="fa-solid fa-globe"></i> English ▾
            </button>
            <a href="login.html" class="nav-signin">Sign In</a>
          </div>
          <button class="hamburger" id="hamburger" onclick="toggleMobileNav()">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
    <div class="mobile-nav" id="mobile-nav">
      ${mobileLinks}
      <div class="mobile-nav-actions">
        <a href="login.html"    class="btn btn-ghost" style="text-align:center">Sign In</a>
        <a href="register.html" class="btn btn-gold"  style="text-align:center">Get Started</a>
      </div>
    </div>`;

  /* Scroll effect */
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* Smooth scroll for anchor links */
  document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileNav();
      }
    });
  });

  /* Active nav link on scroll */
  const sections = ['features','benefits','innovations','templates','pricing','howtostart','reviews'];
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) current = id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  });

  /* Outside click close mobile nav */
  document.addEventListener('click', e => {
    const nav = document.getElementById('mobile-nav');
    const ham = document.getElementById('hamburger');
    if (nav && ham && !nav.contains(e.target) && !ham.contains(e.target)) {
      nav.classList.remove('open');
      ham.classList.remove('open');
    }
  });
}

function toggleMobileNav() {
  document.getElementById('mobile-nav')?.classList.toggle('open');
  document.getElementById('hamburger')?.classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobile-nav')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('open');
}
function toggleLangMenu(btn) {
  // placeholder for language dropdown
}

/* ══════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════ */
function renderFooter() {
  const el = document.getElementById('footer-placeholder');
  if (!el) return;
  el.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-logo-text"> <a href="index.html" class="nav-logo">
            <img class="nav-logo-img" src="assets/img/logo.png" alt="TwiXHotel"
              onerror="this.style.display='none'">
          </a></div>
          <span class="footer-copy">${TH.site.copyright}</span>
          <div class="footer-links">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>`;
}

/* ══════════════════════════════════════════════════════════
   NEWSLETTER
══════════════════════════════════════════════════════════ */
function renderNewsletter() {
  const el = document.getElementById('newsletter-placeholder');
  if (!el) return;
  const n = TH.newsletter;
  // Build ticker content x2 for seamless loop
  const tickerItems = Array(8).fill(n.ticker).map(t => `<span class="ticker-item">${t}</span>`).join('');
  el.innerHTML = `
    <section class="newsletter-section">
      <div class="ticker-wrap">
        <div class="ticker-inner">
          ${tickerItems}${tickerItems}
        </div>
      </div>
      <div class="newsletter-inner">
        <div class="container">
          <h2 class="newsletter-title">${n.title}</h2>
          <p class="newsletter-sub">${n.sub}</p>
          <div class="newsletter-form">
            <input type="email" class="newsletter-input" placeholder="${n.placeholder}" id="nl-email">
            <button class="newsletter-btn" onclick="handleNewsletter()">${n.btn}</button>
          </div>
        </div>
      </div>
    </section>`;
}

function handleNewsletter() {
  const input = document.getElementById('nl-email');
  if (!input || !input.value.includes('@')) {
    if (input) { input.style.outline = '2px solid var(--brown)'; input.focus(); }
    return;
  }
  input.style.outline = '';
  const btn = input.nextElementSibling;
  btn.textContent = '✓ Subscribed!'; btn.disabled = true;
  btn.style.background = 'linear-gradient(135deg,var(--brown-dark),var(--brown))';
  btn.style.color = 'var(--white)';
  setTimeout(() => {
    btn.textContent = TH.newsletter.btn; btn.disabled = false;
    btn.style.background = ''; btn.style.color = '';
    input.value = '';
  }, 3000);
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════════ */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseFloat(e.target.style.transitionDelay || 0) * 1000;
        setTimeout(() => e.target.classList.add('vis'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => obs.observe(el));
}

/* ══════════════════════════════════════════════════════════
   POLICY RENDERER
══════════════════════════════════════════════════════════ */
function renderPolicyPage(data, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <p class="policy-intro">${data.intro}</p>
    ${data.sections.map(s => `
      <div class="policy-section-block">
        <div class="policy-heading">${s.heading}</div>
        ${s.text  ? `<p class="policy-text">${s.text}</p>` : ''}
        ${s.items ? `<ul class="policy-list">${s.items.map(i=>`<li>${i}</li>`).join('')}</ul>` : ''}
      </div>`).join('')}`;
}

/* ══════════════════════════════════════════════════════════
   AUTH — password toggle
══════════════════════════════════════════════════════════ */
function togglePw(inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn   = document.getElementById(btnId);
  if (!input || !btn) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.textContent = show ? '🙈' : '👁️';
}

/* ══════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderNewsletter();
  renderFooter();
  // Small delay so page content renders first
  setTimeout(initReveal, 80);
});
