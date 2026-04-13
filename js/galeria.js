/* ==============================================
   LUMIÈRE — GALERÍA JS
   Filtros + Lightbox
   ============================================== */

// =====================
// FILTROS
// =====================
const filterBtns = document.querySelectorAll('.gal-filter');
const galItems   = document.querySelectorAll('.gal-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galItems.forEach(item => {
      if (filter === 'todos' || item.dataset.cat === filter) {
        item.style.display = 'block';
        // Re-trigger reveal
        item.classList.remove('visible');
        setTimeout(() => item.classList.add('visible'), 50);
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// =====================
// LIGHTBOX
// =====================
const lightbox    = document.getElementById('lightbox');
const lbImg       = document.getElementById('lightboxImg');
const lbCaption   = document.getElementById('lightboxCaption');
const lbClose     = document.getElementById('lightboxClose');
const lbPrev      = document.getElementById('lightboxPrev');
const lbNext      = document.getElementById('lightboxNext');

let currentIndex = 0;
let visibleItems = [];

function getVisibleItems() {
  return Array.from(galItems).filter(i => i.style.display !== 'none');
}

function openLightbox(index) {
  visibleItems = getVisibleItems();
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = visibleItems[currentIndex];
  if (!item) return;
  const img = item.querySelector('img');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = item.dataset.caption || '';
}

galItems.forEach((item, i) => {
  item.addEventListener('click', () => {
    visibleItems = getVisibleItems();
    const visibleIndex = visibleItems.indexOf(item);
    openLightbox(visibleIndex >= 0 ? visibleIndex : 0);
  });
});

lbClose.addEventListener('click', closeLightbox);

lbPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  updateLightbox();
});

lbNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  updateLightbox();
});

// Cerrar con ESC o click fuera
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length; updateLightbox(); }
  if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % visibleItems.length; updateLightbox(); }
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
