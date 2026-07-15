// Prime-Tech Services — site behaviour
document.addEventListener('DOMContentLoaded', () => {

  /* Animate the hero "inspection card" checklist + score readout */
  const items = document.querySelectorAll('.inspect-item');
  const scoreEl = document.querySelector('.inspect-score .value');
  const targetScore = scoreEl ? parseInt(scoreEl.dataset.target || '100', 10) : 0;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (items.length) {
    items.forEach((item, i) => {
      item.style.animationDelay = prefersReducedMotion ? '0s' : `${i * 0.18 + 0.2}s`;
      const delayMs = prefersReducedMotion ? 0 : (i * 180 + 350);
      setTimeout(() => item.classList.add('done'), delayMs);
    });

    if (scoreEl) {
      const finalDelay = prefersReducedMotion ? 0 : (items.length * 180 + 500);
      setTimeout(() => {
        if (prefersReducedMotion) {
          scoreEl.textContent = `${targetScore}%`;
          return;
        }
        let current = 0;
        const step = Math.max(1, Math.round(targetScore / 30));
        const tick = setInterval(() => {
          current = Math.min(targetScore, current + step);
          scoreEl.textContent = `${current}%`;
          if (current >= targetScore) clearInterval(tick);
        }, 20);
      }, finalDelay);
    }
  }

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  /* Contact / quote form — placeholder submit handling.
     Replace this block with a real endpoint (Netlify Forms, Formspree,
     a serverless function, etc.) before going live. See README. */
  const form = document.querySelector('#quote-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      // If using Netlify Forms (recommended — see README), remove this
      // preventDefault so the native form POST reaches Netlify's handler.
      const usingNetlifyForms = form.hasAttribute('data-netlify');
      if (!usingNetlifyForms) {
        e.preventDefault();
        const status = document.querySelector('#form-status');
        if (status) {
          status.textContent = 'Form is not yet connected to a submission endpoint — see README.md.';
        }
      }
    });
  }

  /* Active nav link highlighting based on current page */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});
