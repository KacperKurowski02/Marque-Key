const consentKey = 'mk_marketing_consent_v1';
const banner = document.querySelector('#cookie-banner');
const settings = document.querySelector('#cookie-settings');
const accept = banner.querySelector('[data-consent="accepted"]');
const decline = banner.querySelector('[data-consent="declined"]');

let choice;
let trackingStarted = false;
try {
  choice = localStorage.getItem(consentKey);
} catch {}

function startTracking() {
  if (trackingStarted) return;
  trackingStarted = true;
  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  window._linkedin_data_partner_ids.push('10387417');
  window.lintrk = window.lintrk || function (action, data) {
    window.lintrk.q.push([action, data]);
  };
  window.lintrk.q = window.lintrk.q || [];

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
  document.head.append(script);
}

function saveChoice(value) {
  choice = value;
  let saved = false;
  try {
    localStorage.setItem(consentKey, value);
    saved = true;
  } catch {}

  banner.hidden = true;
  settings.focus({ preventScroll: true });
  if (value === 'accepted' && saved) startTracking();
  if (value === 'declined' && trackingStarted) location.reload();
}

settings.addEventListener('click', () => {
  banner.hidden = false;
  decline.focus();
});
accept.addEventListener('click', () => saveChoice('accepted'));
decline.addEventListener('click', () => saveChoice('declined'));
window.addEventListener('storage', (event) => {
  if (event.key === consentKey && trackingStarted && event.newValue !== 'accepted') {
    location.reload();
  }
});

if (choice === 'accepted') startTracking();
else if (choice !== 'declined') banner.hidden = false;
