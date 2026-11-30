const toggle = document.querySelector('#navToggle');
const drawer = document.querySelector('#mobileDrawer');
const overlay = document.querySelector('#drawerOverlay');
const closeButton = document.querySelector('#drawerClose');
const narrow = matchMedia('(max-width: 1200px)');
const drawerControls = [...drawer.querySelectorAll('button, a[href]')];

function closeDrawer() {
  if (!drawer.classList.contains('open')) return;
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  drawer.inert = true;
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  const fallback = document.querySelector('#navbar a');
  (narrow.matches ? toggle : fallback).focus({ preventScroll: true });
}

toggle.addEventListener('click', () => {
  drawer.inert = false;
  drawer.classList.add('open');
  overlay.classList.add('open');
  toggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  closeButton.focus();
});
closeButton.addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);
drawer.addEventListener('click', (event) => {
  if (event.target.closest('a[href]')) closeDrawer();
});
narrow.addEventListener('change', (event) => {
  if (!event.matches) closeDrawer();
});

document.addEventListener('keydown', (event) => {
  if (!drawer.classList.contains('open')) return;
  if (event.key === 'Escape') closeDrawer();
  if (event.key !== 'Tab') return;

  const first = drawerControls[0];
  const last = drawerControls.at(-1);
  if (!drawer.contains(document.activeElement) ||
      (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});
