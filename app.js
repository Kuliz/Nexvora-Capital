'use strict';
const $ = id => document.getElementById(id);
if ($('year')) $('year').textContent = new Date().getFullYear();
const form = $('order');
if (form) {
  document.querySelectorAll('.plan-link').forEach(link => link.addEventListener('click', () => { $('plan').value = link.dataset.plan; }));
  const schedule = () => { $('schedule').hidden = $('setup-choice').value !== 'Guided setup session'; };
  $('setup-choice').addEventListener('change', schedule); schedule();
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!navigator.onLine) { $('form-status').textContent = 'Reconnect to the internet to send your WhatsApp request. No order has been sent.'; return; }
    const clean = id => $(id).value.trim().replace(/[\r\n]+/g, ' ');
    const lines = ['Hello THE NEXVORA TEAM, I would like assistance with TNT Rapid Scalper.', '', 'Licence: ' + clean('plan'), 'Setup: ' + clean('setup-choice')];
    if (clean('name')) lines.push('Name: ' + clean('name'));
    if (clean('broker')) lines.push('Broker: ' + clean('broker'));
    if (!$('schedule').hidden && (clean('day') || clean('time'))) lines.push('Preferred session (CAT): ' + [clean('day'), clean('time')].filter(Boolean).join(' '));
    lines.push('', 'Please confirm pricing, account compatibility, availability and next steps.');
    const phone = window.NEXVORA.whatsapp;
    if (!/^\d{8,15}$/.test(phone)) { $('form-status').textContent = 'Invalid support contact. Please email the team.'; return; }
    $('form-status').textContent = 'Opening WhatsApp. Your request is not confirmed until the team replies.';
    location.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(lines.join('\n'));
  });
}
