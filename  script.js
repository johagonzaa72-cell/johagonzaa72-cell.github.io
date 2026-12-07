
// Efecto suave al aparecer las tarjetas
const cards = document.querySelectorAll('.card');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  cards.forEach((card) => {
    observer.observe(card);
  });
}
