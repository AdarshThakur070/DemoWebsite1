const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const contactForm = document.querySelector('#contactForm');
const yearEl = document.querySelector('#year');

navToggle?.addEventListener('click', () => {
  const isOpen = siteNav?.classList.toggle('show');
  navToggle?.classList.toggle('open');
  navToggle?.setAttribute('aria-expanded', String(isOpen));
  navToggle?.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  if (!name || !email || !message) {
    alert('Please complete all fields before sending.');
    return;
  }

  alert(`Thanks, ${name}! Your message has been sent successfully.`);
  contactForm.reset();
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
