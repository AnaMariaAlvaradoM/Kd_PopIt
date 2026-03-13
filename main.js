/* ============================================================
   НЕ_ПУПЫРКА.РУ — main.js
   Funcionalidades:
     1. Menú hamburguesa (burger menu) para mobile
     2. Carousel / slider de imágenes en el Hero
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. MENÚ HAMBURGUESA
  ---------------------------------------------------------- */
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar el menú al hacer clic en un enlace
    nav.querySelectorAll('.header__nav-link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', false);
      });
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener('click', (e) => {
      if (!burger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', false);
      }
    });
  }


  /* ----------------------------------------------------------
     2. CAROUSEL / SLIDER en el Hero
     Rota entre las imágenes de fondo disponibles
  ---------------------------------------------------------- */
  const heroImg = document.querySelector('.hero__img');

  if (heroImg) {
    // Imágenes que se van a rotar
    const slides = [
      { src: 'background.png',  alt: 'Pop It paleta arcoíris — fondo naranja' },
      { src: 'background2.png', alt: 'Pop It paleta arcoíris — fondo rojo' },
    ];

    let current = 0;
    const INTERVAL_MS = 3500;

    function goToSlide(index) {
      // Fade out
      heroImg.style.transition = 'opacity 0.45s ease';
      heroImg.style.opacity = '0';

      setTimeout(() => {
        heroImg.src = slides[index].src;
        heroImg.alt = slides[index].alt;

        // Fade in
        heroImg.style.opacity = '1';
      }, 450);
    }

    // Autoplay
    const autoplay = setInterval(() => {
      current = (current + 1) % slides.length;
      goToSlide(current);
    }, INTERVAL_MS);

    // Detener el autoplay si el usuario hace hover en la imagen
    heroImg.addEventListener('mouseenter', () => clearInterval(autoplay));
  }


  /* ----------------------------------------------------------
     3. SCROLL SUAVE para navegadores que no lo soporten nativamente
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
