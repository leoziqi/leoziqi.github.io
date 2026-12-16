/* Accessible, keyboard-operable viewer for the existing photo links. */
(function () {
  let links = [], index = 0, previousFocus;
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-label', 'Photograph viewer');
  dialog.innerHTML = '<div class="gallery-controls"><button type="button" data-prev aria-label="Previous photograph">‹</button><button type="button" data-close>Close</button><button type="button" data-next aria-label="Next photograph">›</button></div><figure><img alt=""><figcaption></figcaption></figure>';
  function show() {
    const link = links[index];
    dialog.querySelector('img').src = link.href;
    dialog.querySelector('img').alt = link.dataset.caption;
    dialog.querySelector('figcaption').textContent = link.dataset.caption;
  }
  function step(n) { index = (index + n + links.length) % links.length; show(); }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.photo-open');
    if (!link || !dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    links = Array.from(link.closest('.photo-grid').querySelectorAll('.photo-open'));
    index = links.indexOf(link);
    previousFocus = link;
    show();
    if (!dialog.isConnected) document.body.append(dialog);
    dialog.showModal();
  });
  dialog.querySelector('[data-prev]').addEventListener('click', () => step(-1));
  dialog.querySelector('[data-next]').addEventListener('click', () => step(1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  dialog.addEventListener('close', () => previousFocus?.focus());
})();
