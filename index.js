const cta = document.querySelector('.cta');

cta?.addEventListener('click', () => {
  cta.classList.add('cta-clicked');
  window.setTimeout(() => cta.classList.remove('cta-clicked'), 260);
});
