/* ==============================================
   LUMIÈRE — CONTACTO JS
   Validación y feedback del formulario
   ============================================== */

const form = document.getElementById('contactForm');

if (form) {
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Cambiar estado del botón
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '.7';

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        // Éxito
        form.innerHTML = `
          <div style="text-align:center; padding: 3rem 1rem;">
            <div style="font-size:2.5rem; color:var(--gold); margin-bottom:1rem;">✦</div>
            <h3 style="font-family:var(--font-display); font-size:2rem; font-weight:300; margin-bottom:1rem;">
              ¡Gracias por escribirnos!
            </h3>
            <p style="color:var(--muted); line-height:1.8; max-width:420px; margin:0 auto 2rem;">
              Hemos recibido tu solicitud. Nos pondremos en contacto contigo en menos de 24 horas para comenzar a crear algo extraordinario juntos.
            </p>
            <a href="index.html" class="btn btn--outline">Volver al inicio</a>
          </div>
        `;
      } else {
        throw new Error('Error en el envío');
      }
    } catch (err) {
      submitBtn.textContent = 'Enviar solicitud';
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';

      // Mostrar error
      const errorEl = document.createElement('p');
      errorEl.textContent = 'Hubo un error al enviar. Por favor intenta por WhatsApp.';
      errorEl.style.cssText = 'color:#ef4444; font-size:.82rem; text-align:center; margin-top:.75rem;';
      submitBtn.insertAdjacentElement('afterend', errorEl);
      setTimeout(() => errorEl.remove(), 5000);
    }
  });

  // Animación en focus de inputs
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('focus', () => {
      el.parentElement.style.transform = 'translateY(-1px)';
    });
    el.addEventListener('blur', () => {
      el.parentElement.style.transform = '';
    });
  });
}
