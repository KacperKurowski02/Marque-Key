const form = document.querySelector('#mq-form');
const submit = form.querySelector('button[type="submit"]');
const error = document.querySelector('#form-error');
const success = document.querySelector('#form-ok');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  error.hidden = true;
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)),
    });
    if (!response.ok) throw new Error('Contact form submission failed');
    form.reset();
    success.classList.add('is-visible');
    success.focus();
  } catch {
    error.hidden = false;
    error.focus();
  } finally {
    form.removeAttribute('aria-busy');
    submit.disabled = false;
  }
});
form.addEventListener('input', () => {
  success.classList.remove('is-visible');
});
