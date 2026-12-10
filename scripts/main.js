const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));
document.querySelectorAll('[data-issue]').forEach(link => link.addEventListener('click', () => { document.querySelector('#issue').value = link.dataset.issue; }));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#enquiry').addEventListener('submit', event => {
  event.preventDefault();
  const issue = document.querySelector('#issue').value;
  const property = document.querySelector('#property').value;
  const area = document.querySelector('#area').value.trim();
  const message = document.querySelector('#message').value.trim();
  const text = `Hello TNE, I would like to enquire about toilet and drain odour servicing.\n\nIssue: ${issue}\nProperty: ${property}${area ? `\nArea: ${area}` : ''}${message ? `\nDetails: ${message}` : ''}\n\nPlease advise on the next step and quotation.`;
  window.open(`https://wa.me/6585037300?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});
