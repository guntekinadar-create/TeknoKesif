/* Ortak gezinme ve küçük arayüz davranışları. Harici kütüphane kullanılmaz. */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Menüyü aç');
        nav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Menüyü aç');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }
  const backTop = document.querySelector('.back-to-top');
  if (backTop) {
    const update = () => backTop.classList.toggle('is-visible', window.scrollY > 460);
    window.addEventListener('scroll', update, { passive: true });
    update();
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const feedbackForm = document.querySelector('#feedback-form');
  if (feedbackForm) {
    const message = document.querySelector('#feedback-message');
    const status = document.querySelector('#feedback-status');
    feedbackForm.addEventListener('submit', async event => {
      event.preventDefault();
      const text = message.value.trim();
      if (!text) { message.focus(); return; }
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Metin panoya kopyalandı. Bu siteden otomatik olarak gönderilmedi.';
      } catch {
        message.focus();
        message.select();
        status.textContent = 'Metin seçildi. Kopyalamak için Ctrl+C (Mac’te ⌘C) kullan; site mesajı göndermez.';
      }
    });
  }
})();
