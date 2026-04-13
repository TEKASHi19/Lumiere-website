/* ==============================================
   LUMIÈRE — SERVICIOS JS
   FAQ Accordion
   ============================================== */

const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq__question');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Cerrar todos
    faqItems.forEach(i => i.classList.remove('open'));
    // Abrir el que se clickeó (si no estaba abierto)
    if (!isOpen) item.classList.add('open');
  });
});
