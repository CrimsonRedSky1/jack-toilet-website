(() => {
  'use strict';
  const root = document.documentElement;
  const scriptBase = new URL('../', document.currentScript.src);
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const header = document.querySelector('.site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function closeMenu(returnFocus = false) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('use').setAttribute('href', '#i-menu');
    nav.classList.remove('open');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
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
  document.querySelector('#enquiry')?.addEventListener('submit', event => {
    event.preventDefault();
    const issue = document.querySelector('#issue').value;
    const property = document.querySelector('#property').value;
    const area = document.querySelector('#area').value.trim();
    const message = document.querySelector('#message').value.trim();
    const text = `Hello TNEdraincare, I would like to enquire about toilet and drain odour servicing.\n\nIssue: ${issue}\nProperty: ${property}${area ? `\nArea: ${area}` : ''}${message ? `\nDetails: ${message}` : ''}\n\nPlease advise on the next step and quotation.`;
    // Same-tab navigation works on mobile and avoids popup blockers.
    window.location.assign(`https://wa.me/6585037300?text=${encodeURIComponent(text)}`);
  });

  const servicePhoto = document.querySelector('#service-photo');
  const servicePhotos = {
    trap: { src: 'assets/trap-servicing.webp', alt: 'TNE technician servicing a household drain' },
    toilet: { src: 'assets/bathroom.webp', alt: 'Modern bathroom with a basin and toilet from TNE’s plumbing website' },
    drain: { src: 'assets/trap-servicing.webp', alt: 'TNE technician servicing a household drain' }
  };
  const serviceDetails = [...document.querySelectorAll('[data-service]')];
  serviceDetails.forEach(detail => detail.addEventListener('toggle', () => {
    if (!detail.open || !servicePhoto) return;
    serviceDetails.forEach(other => { if (other !== detail) other.open = false; });
    const photo = servicePhotos[detail.dataset.service];
    servicePhoto.src = new URL(photo.src, scriptBase).href;
    servicePhoto.alt = photo.alt;
  }));

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    updateScroll();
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

  const serviceMenu = document.querySelector('.nav-services');
  document.addEventListener('click', event => {
    if (serviceMenu?.open && !serviceMenu.contains(event.target)) serviceMenu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && serviceMenu?.open) { serviceMenu.open = false; serviceMenu.querySelector('summary').focus(); }
  });
  const hero = document.querySelector('.hero');
  const progress = document.querySelector('.scroll-progress');
  let scrollQueued = false;
  function updateScroll() {
    scrollQueued = false;
    const scroll = window.scrollY;
    header.classList.toggle('scrolled', scroll > 40);
    const maxScroll = root.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, Math.max(0, scroll / maxScroll)) : 0})`;
    const animate = !reducedMotion.matches && window.innerWidth > 600;
    const shift = animate && hero ? -Math.min(scroll * 0.09, hero.offsetHeight * 0.08) : 0;
    if (hero) hero.style.setProperty('--hero-shift', `${shift}px`);
  }
  function queueScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScroll);
    }
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  updateScroll();
})();
