'use strict';
(() => {
  const resourceURLs = window.D2AVN_LINKS || {};
  document.querySelectorAll('[data-resource]').forEach(link => {
    const value = resourceURLs[link.dataset.resource];
    if (typeof value !== 'string' || !/^https?:\/\//i.test(value.trim())) return;
    link.href = value.trim();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (link.classList.contains('is-pending')) link.querySelector('.resource-status').hidden = true;
    link.classList.remove('is-pending');
    link.removeAttribute('aria-disabled');
    link.removeAttribute('tabindex');
    link.removeAttribute('title');
  });
  const dialog = document.getElementById('figure-dialog');
  const image = document.getElementById('enlarged-figure');
  const caption = document.getElementById('figure-caption');
  document.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => {
      image.src = button.dataset.zoom;
      image.alt = button.dataset.caption;
      caption.textContent = button.dataset.caption;
      dialog.showModal();
    });
  });
  document.getElementById('close-figure').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
})();
