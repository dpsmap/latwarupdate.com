const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !expanded);
});

navLinks.forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('is-open');
}));

const heroImage = document.querySelector('.hero-image');
const heroCaption = document.querySelector('.hero-lede');
const heroSlides = [
  {src: 'assets/images/slide1.jpg', alt: 'Garment manufacturing at Lat War', caption: 'HIGH STANDARD OF PRODUCTION'},
  {src: 'assets/images/slide2.jpg', alt: 'Lat War paper mill in Yaeni', caption: 'RELIABLE AND EFFICIENT'},
  {src: 'assets/images/slide3.jpg', alt: 'Industrial facility in Myanmar', caption: 'HIGH QUALITY PRODUCTS'},
  {src: 'assets/images/slide4.jpg', alt: 'Lat War real estate development', caption: 'HIGH STANDARD OF PRODUCTION'}
];
let activeSlide = 0;
let slideTimer;
let slideTransitionTimer;
function showSlide(index) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeSlide];
  window.clearTimeout(slideTransitionTimer);
  heroImage.style.opacity = '0';
  heroCaption.style.opacity = '0';
  slideTransitionTimer = window.setTimeout(() => {
    heroImage.onload = () => { heroImage.style.opacity = '1'; };
    heroImage.src = slide.src;
    heroImage.alt = slide.alt;
    heroCaption.textContent = slide.caption;
    heroCaption.style.opacity = '1';
  }, 280);
}
function restartSlideshow() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
}
document.querySelectorAll('[data-slide-step]').forEach(button => {
  button.addEventListener('click', () => {
    showSlide(activeSlide + Number(button.dataset.slideStep));
    restartSlideshow();
  });
});
restartSlideshow();

const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = ['garments', 'paper', 'real-estate'].includes(entry.target.id) ? 'businesses' : entry.target.id;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${target}`));
    });
  }, {rootMargin: '-32% 0px -58% 0px'});
  sections.forEach(section => sectionObserver.observe(section));
}

document.querySelectorAll('.timeline-gallery img').forEach(image => {
  image.addEventListener('click', () => {
    const dialog = document.querySelector('.image-dialog');
    const largeImage = dialog.querySelector('img');
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    dialog.showModal();
  });
});
const imageDialog = document.querySelector('.image-dialog');
imageDialog.querySelector('.dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name')).trim();
  const email = String(form.get('email')).trim();
  const subject = String(form.get('subject')).trim();
  const message = String(form.get('message')).trim();
  const body = `Name: ${name}\nEmail: ${email}\nInterested in: ${subject}\n\n${message}`;
  document.querySelector('#form-note').textContent = 'Opening your email app to send this enquiry…';
  window.location.href = `mailto:latwar@gmail.com?subject=${encodeURIComponent(`Lat War enquiry — ${subject}`)}&body=${encodeURIComponent(body)}`;
});
document.querySelector('#year').textContent = new Date().getFullYear();
