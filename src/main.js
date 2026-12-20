// Footer year
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

// Reel filters
const chips = document.querySelectorAll('.chip');
const reels = document.querySelectorAll('#reels .reel');
const reelsRow = document.getElementById('reels');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    reels.forEach((reel) => {
      reel.hidden = filter !== 'all' && reel.dataset.cat !== filter;
    });
    if (reelsRow) reelsRow.scrollTo({ left: 0 });
  });
});

// Video player
const player = document.getElementById('player');
const video = document.getElementById('player-video');
const closeBtn = document.getElementById('player-close');

function closePlayer() {
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (player.open) player.close();
}

document.querySelectorAll('[data-video]').forEach((reel) => {
  reel.addEventListener('click', () => {
    video.src = reel.dataset.video;
    video.setAttribute('aria-label', reel.getAttribute('aria-label').replace('Lire le ', ''));
    player.classList.toggle('player--wide', reel.hasAttribute('data-wide'));
    player.showModal();
    video.play().catch(() => {});
  });
});

closeBtn.addEventListener('click', closePlayer);
player.addEventListener('close', closePlayer);
player.addEventListener('click', (event) => {
  if (event.target === player) closePlayer();
});

// Brand galleries
document.querySelectorAll('[data-gallery]').forEach((trigger) => {
  const gallery = document.getElementById(trigger.dataset.gallery);
  if (!gallery) return;
  trigger.addEventListener('click', () => gallery.showModal());
  gallery.querySelector('.gallery__close').addEventListener('click', () => gallery.close());
  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close();
  });
});
