(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const header = document.querySelector('.site-header');
  const motionButton = document.querySelector('#motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = reducedMotion.matches;
  let userSetMotion = false;

  function closeMenu(returnFocus = false) {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  document.querySelectorAll('[data-issue]').forEach(link => link.addEventListener('click', () => {
    document.querySelector('#issue').value = link.dataset.issue;
  }));
  document.querySelectorAll('[data-property]').forEach(link => link.addEventListener('click', () => {
    document.querySelector('#property').value = link.dataset.property;
  }));
  document.querySelector('#year').textContent = new Date().getFullYear();

  // Keep the enquiry on the visitor's device until they choose to send it in WhatsApp.
  document.querySelector('#enquiry').addEventListener('submit', event => {
    event.preventDefault();
    const issue = document.querySelector('#issue').value;
    const property = document.querySelector('#property').value;
    const area = document.querySelector('#area').value.trim();
    const message = document.querySelector('#message').value.trim();
    const text = `Hello TNE, I would like to enquire about toilet and drain odour servicing.\n\nIssue: ${issue}\nProperty: ${property}${area ? `\nArea: ${area}` : ''}${message ? `\nDetails: ${message}` : ''}\n\nPlease advise on the next step and quotation.`;
    // Same-tab navigation works on mobile and avoids popup blockers.
    window.location.assign(`https://wa.me/6585037300?text=${encodeURIComponent(text)}`);
  });

  const servicePhoto = document.querySelector('#service-photo');
  const servicePhotos = {
    trap: { src: 'assets/trap-servicing.webp', alt: 'TNE technician servicing a household drain' },
    toilet: { src: 'assets/bathroom.webp', alt: 'Modern bathroom with a basin and toilet from TNE’s plumbing website' },
    drain: { src: 'assets/jetting.webp', alt: 'TNE high-pressure drain jetting equipment in use' }
  };
  const serviceDetails = [...document.querySelectorAll('[data-service]')];
  serviceDetails.forEach(detail => detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    serviceDetails.forEach(other => { if (other !== detail) other.open = false; });
    const photo = servicePhotos[detail.dataset.service];
    servicePhoto.src = photo.src;
    servicePhoto.alt = photo.alt;
  }));

  function updateMotion() {
    root.classList.toggle('motion-paused', motionPaused || reducedMotion.matches);
    const paused = motionPaused || reducedMotion.matches;
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.setAttribute('aria-label', paused ? 'Resume animations' : 'Pause animations');
    motionButton.querySelector('.pause-icon').textContent = paused ? '▷' : 'Ⅱ';
    motionButton.querySelector('.motion-label').textContent = paused ? 'Resume motion' : 'Pause motion';
    // A system preference always wins; the control explains why motion stays off.
    motionButton.disabled = reducedMotion.matches;
    if (reducedMotion.matches) {
      motionButton.setAttribute('aria-label', 'Animations disabled by your reduced motion preference');
      motionButton.querySelector('.motion-label').textContent = 'Motion off';
    }
    updateScroll();
  }
  motionButton.addEventListener('click', () => {
    userSetMotion = true;
    motionPaused = !motionPaused;
    updateMotion();
  });
  reducedMotion.addEventListener('change', () => {
    if (!userSetMotion) motionPaused = reducedMotion.matches;
    updateMotion();
  });

  // Progressive enhancement: all content is visible if JavaScript or observers are unavailable.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    root.classList.add('reveal-ready');
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }

  const hero = document.querySelector('.hero');
  const progress = document.querySelector('.scroll-progress');
  let scrollQueued = false;
  function updateScroll() {
    scrollQueued = false;
    const scroll = window.scrollY;
    header.classList.toggle('scrolled', scroll > 40);
    const maxScroll = root.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, Math.max(0, scroll / maxScroll)) : 0})`;
    const animate = !motionPaused && !reducedMotion.matches && window.innerWidth > 600;
    const shift = animate ? -Math.min(scroll * 0.09, hero.offsetHeight * 0.08) : 0;
    hero.style.setProperty('--hero-shift', `${shift}px`);
  }
  function queueScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScroll);
    }
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  updateMotion();
})();
