 const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));

  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.textContent = open ? '✕' : '☰';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open'); hamburger.textContent = '☰';
  }));

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelector('.skill-bar')?.classList.add('animated');
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-card').forEach(c => barObs.observe(c));

  const form = document.getElementById('portfolioForm');
  const success = document.getElementById('portfolioSuccess');
  function validate(id, errId, check) {
    const el = document.getElementById(id), err = document.getElementById(errId);
    const ok = check(el.value.trim());
    el.classList.toggle('error', !ok); err.style.display = ok ? 'none' : 'block';
    return ok;
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v1 = validate('pName','pNameErr', v => v.length > 0);
    const v2 = validate('pEmail','pEmailErr', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    const v3 = validate('pMsg','pMsgErr', v => v.length >= 10);
    if (v1 && v2 && v3) { form.style.display = 'none'; success.style.display = 'block'; }
  });
  ['pName','pEmail','pMsg'].forEach(id => document.getElementById(id).addEventListener('input', function() { this.classList.remove('error'); }));
