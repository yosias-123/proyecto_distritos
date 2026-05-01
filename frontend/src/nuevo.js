// src/nuevo.js
import { createDistrito } from './api.js';

const nomInput  = document.getElementById('nom_dis');
const codInput  = document.getElementById('cod_postal');
const supInput  = document.getElementById('supervision');
const pobInput  = document.getElementById('poblacion');
const errNom    = document.getElementById('errNom');
const errCod    = document.getElementById('errCod');
const errSup    = document.getElementById('errSup');
const errPob    = document.getElementById('errPob');
const btnSubmit = document.getElementById('btnSubmit');
const btnText   = document.getElementById('btnText');
const spinner   = document.getElementById('spinner');

// ── Validación inline ────────────────────────────────────────
function validateField(input, errEl, msg) {
  if (!input.value.trim()) {
    input.classList.add('error');
    errEl.style.display = 'block';
    errEl.textContent = msg;
    return false;
  }
  input.classList.remove('error');
  errEl.style.display = 'none';
  return true;
}

nomInput.addEventListener('input', () => validateField(nomInput, errNom, 'Ingresa el nombre del distrito.'));
codInput.addEventListener('input', () => validateField(codInput, errCod, 'Ingresa el código postal.'));
supInput.addEventListener('input', () => validateField(supInput, errSup, 'Ingresa el nombre del alcalde.'));
pobInput.addEventListener('input', () => validateField(pobInput, errPob, 'Ingresa la población.'));

// ── Submit ───────────────────────────────────────────────────
btnSubmit.addEventListener('click', async () => {
  const okNom = validateField(nomInput, errNom, 'Ingresa el nombre del distrito.');
  const okCod = validateField(codInput, errCod, 'Ingresa el código postal.');
  const okSup = validateField(supInput, errSup, 'Ingresa el nombre del alcalde.');
  const okPob = validateField(pobInput, errPob, 'Ingresa la población.');
  if (!okNom || !okCod || !okSup || !okPob) return;

  btnText.style.display = 'none';
  spinner.style.display = 'block';
  btnSubmit.disabled    = true;

  try {
    await createDistrito({
      nom_dis:    nomInput.value.trim(),
      cod_postal: codInput.value.trim(),
      supervision: supInput.value.trim(),
      poblacion:  parseInt(pobInput.value),
    });

    showToast('¡Distrito registrado!', 'success');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);

  } catch (err) {
    showToast(err.message, 'error');
    btnText.style.display = 'block';
    spinner.style.display = 'none';
    btnSubmit.disabled    = false;
  }
});

// ── Toast ────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className   = `show ${type}`;
  setTimeout(() => { toast.className = ''; }, 3500);
}
