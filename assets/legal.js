const dialogs = [...document.querySelectorAll('dialog.modal-overlay')];

function restorePage() {
  document.body.classList.remove('legal-open');
  if (dialogs.some((dialog) => '#' + dialog.id === location.hash)) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

function openLegalDialog(id) {
  const dialog = dialogs.find((item) => item.id === id);
  if (!dialog || dialog.open) return;
  dialogs.filter((item) => item.open).forEach((item) => item.close());
  dialog.showModal();
  document.body.classList.add('legal-open');
}

for (const dialog of dialogs) {
  dialog.addEventListener('close', () => {
    if (!dialogs.some((item) => item.open)) restorePage();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('.modal-x').addEventListener('click', () => dialog.close());
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#modal-"]');
  if (!link || !dialogs.some((dialog) => '#' + dialog.id === link.hash)) return;
  event.preventDefault();
  openLegalDialog(link.hash.slice(1));
});

function openFromHash() {
  openLegalDialog(location.hash.slice(1));
}
window.addEventListener('hashchange', openFromHash);
openFromHash();
