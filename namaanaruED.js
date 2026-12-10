// カット画像の拡大表示（namaanaruED.html 用。.shot が無いページでは何もしない）
(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const img = box.querySelector('img');
  const closeBtn = box.querySelector('.close');
  let lastFocus = null;

  const open = (n) => {
    lastFocus = document.activeElement;
    img.onerror = () => { img.onerror = null; img.src = 'images/small/small' + n + '.jpg'; };
    img.src = 'images/big/big' + n + '.jpg';
    img.alt = 'カット' + n + 'の拡大画像';
    box.hidden = false;
    document.body.classList.add('is-locked');
    closeBtn.focus();
  };
  const close = () => {
    box.hidden = true;
    img.removeAttribute('src');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('.shot').forEach((b) => {
    b.type = 'button';
    if (!b.hasAttribute('aria-label')) b.setAttribute('aria-label', 'カット' + b.dataset.n + 'を拡大');
    b.addEventListener('click', () => open(b.dataset.n));
  });
  box.addEventListener('click', (e) => { if (e.target !== img) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
