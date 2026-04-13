/* ==============================================
   LUMIÈRE — NOSOTROS JS
   Contador animado de números
   ============================================== */

const numberEls = document.querySelectorAll('.number-item__val');

function animateNumber(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing out
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

const numObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateNumber(entry.target);
      numObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

numberEls.forEach(el => numObserver.observe(el));
