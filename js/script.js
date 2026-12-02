'use strict';

const CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbw7vRFqUZ2N1UcOse5LSVHx27oqSh3lWVHh51Sbq5Tr2i8TjZ_BvjAaK76XI1z49QOLuw/exec',
  enlaces: {
    menu: 'https://upaentertainment.com/cataleya/',
    reservas: 'https://ig.me/m/cataleya_restobar/',
    contacto: 'https://wa.me/573156860356'
  }
};
const form = document.getElementById('benefit-form');
const status = document.getElementById('form-status');
const phone = document.getElementById('whatsapp');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const button = form.querySelector('button[type="submit"]');
const consentBlock = document.getElementById('consent-block');
const consent = document.getElementById('consent');
let sending = false;

function setStatus(message, kind = 'info') {
  status.textContent = message;
  status.dataset.kind = kind;
  status.hidden = false;
}
function validPhone() {
  const value = phone.value.trim();
  const digits = value.replace(/\D/g, '');
  const valid = /^\+?\d[\d\s().-]*$/.test(value) && digits.length >= 10 && digits.length <= 15;
  phone.setCustomValidity(value && !valid ? 'Escribe un número de WhatsApp de 10 a 15 dígitos.' : '');
  return valid;
}
function endpointValido() {
  return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(CONFIG.endpoint.trim());
}
phone.addEventListener('input', validPhone);
nombre.addEventListener('input', () => nombre.setCustomValidity(''));
document.querySelectorAll('[data-link]').forEach(link => {
  const url = CONFIG.enlaces[link.dataset.link];
  if (url) link.href = url;
});

consentBlock.hidden = false;
consent.required = true;
function listo() {
  if (!endpointValido()) {
    setStatus('Falta configurar la URL de Google Apps Script (/exec).', 'error');
    return false;
  }
  return true;
}
button.disabled = !listo();

form.addEventListener('submit', event => {
  event.preventDefault();
  if (sending || !listo()) return;
  nombre.setCustomValidity(nombre.value.trim().length < 2 ? 'Escribe tu nombre.' : '');
  validPhone();
  if (!form.reportValidity()) return;
  sending = true;
  button.disabled = true;
  button.querySelector('span').textContent = 'Enviando…';
  status.hidden = true;
  // POST nativo: la confirmación la genera Apps Script tras guardar.
  // No se usa fetch no-cors, que no permite confirmar el resultado.
  form.action = CONFIG.endpoint.trim();
  HTMLFormElement.prototype.submit.call(form);
});
window.addEventListener('pageshow', () => {
  sending = false;
  button.disabled = !listo();
  button.querySelector('span').textContent = 'Quiero mi beneficio';
});
