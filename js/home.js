/* ==============================================
   LUMIÈRE — HOME JS
   ============================================== */

// Testimonials slider
const slider = document.getElementById('testimonialsSlider');
const dotsWrap = document.getElementById('testimonialsDots');

if (slider && dotsWrap) {
  const testimonials = slider.querySelectorAll('.testimonial');
  const dots = dotsWrap.querySelectorAll('.dot');
  let current = 0;
  let timer;

  function goTo(index) {
    testimonials[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    testimonials[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() {
    goTo((current + 1) % testimonials.length);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index));
      clearInterval(timer);
      timer = setInterval(next, 5000);
    });
  });

  timer = setInterval(next, 5000);
}
