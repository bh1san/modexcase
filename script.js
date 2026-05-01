document.addEventListener('DOMContentLoaded', () => {

  /* ── Loader ── */
  window.addEventListener('load', () => {
    setTimeout(() => document.querySelector('.loader').classList.add('done'), 1000);
  });

  /* ── Custom Cursor ── */
  const cursor = document.querySelector('.cursor');
  const ring = document.querySelector('.cursor-ring');
  if (cursor && ring && window.innerWidth > 600) {
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX - 6 + 'px';
      cursor.style.top = e.clientY - 6 + 'px';
      ring.style.left = e.clientX + 'px';
      ring.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .port-item, .svc-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* ── Nav Scroll ── */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 80));

  /* ── Hamburger ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const s = hamburger.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        s[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        s[1].style.opacity = '0';
        s[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        s.forEach(x => { x.style.transform = ''; x.style.opacity = ''; });
      }
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(x => { x.style.transform = ''; x.style.opacity = ''; });
      });
    });
  }

  /* ── Hero Image Zoom ── */
  setTimeout(() => {
    const hm = document.querySelector('.hero-media');
    if (hm) hm.classList.add('loaded');
  }, 200);

  /* ── Scroll Reveal ── */
  const rvObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

  /* ── Counter Animation ── */
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.ceil(target / 50);
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur + suffix;
      }, 35);
      cObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(c => cObs.observe(c));

  /* ── Parallax ── */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.style.transform = `translateY(${(sy - el.offsetTop) * speed}px)`;
      }
    });
  });

  /* ── Booking Form ── */
  const form = document.getElementById('bookingForm');
  const modal = document.getElementById('successModal');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      btn.textContent = 'SUBMITTING...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'START YOUR PROJECT';
        btn.disabled = false;
        form.reset();
        if (modal) modal.classList.add('on');
      }, 1500);
    });
  }
  if (modal) {
    document.getElementById('modalClose')?.addEventListener('click', e => { e.preventDefault(); modal.classList.remove('on'); });
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('on'); });
  }

  /* ── Smooth Scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });

});
