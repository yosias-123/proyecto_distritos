// src/main.js
// Lógica del frontend para index.html (grid, búsqueda, paginación, CRUD)

import { fetchDistritos, updateDistrito, deleteDistrito } from './api.js';

// ── Estado global de la vista ────────────────────────────────
let state = {
  page:   1,
  limit:  10,
  search: '',
  total:  0,
  pages:  0,
};

// ── Referencias al DOM ───────────────────────────────────────
const tableBody    = document.getElementById('tableBody');
const pagination   = document.getElementById('pagination');
const searchInput  = document.getElementById('searchInput');
const badgeTotal   = document.getElementById('badgeTotal');
const emptyState   = document.getElementById('emptyState');

// Modal
const modalOverlay  = document.getElementById('modalOverlay');
const editId        = document.getElementById('editId');
const editNom       = document.getElementById('editNom');
const editCod       = document.getElementById('editCod');
const editSup       = document.getElementById('editSup');
const editPob       = document.getElementById('editPob');
const btnCancelModal= document.getElementById('btnCancelModal');
const btnSaveModal  = document.getElementById('btnSaveModal');

// ── Renderizar tabla ─────────────────────────────────────────
function renderTable(rows) {
  if (!rows.length) {
    tableBody.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  tableBody.innerHTML = rows.map(d => `
    <tr data-id="${d.id_dis}">
      <td><span class="id-chip">${d.id_dis}</span></td>
      <td>${d.nom_dis}</td>
      <td><span class="postal-chip">${d.cod_postal}</span></td>
      <td>${d.supervision}</td>
      <td>${Number(d.poblacion).toLocaleString('es-PE')}</td>
      <td>
        <div class="actions">
          <button class="btn-icon btn-edit" data-action="edit"
            data-id="${d.id_dis}"
            data-nom="${d.nom_dis}"
            data-cod="${d.cod_postal}"
            data-sup="${d.supervision}"
            data-pob="${d.poblacion}">
            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5m-1.414-9.414a2 2 0 1 1 2.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
            Editar
          </button>
          <button class="btn-icon btn-delete" data-action="delete" data-id="${d.id_dis}">
            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── Renderizar paginación ────────────────────────────────────
function renderPagination() {
  const { page, pages } = state;
  if (pages <= 1) { pagination.innerHTML = ''; return; }

  let html = `
    <button class="page-btn" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''}>‹ Ant.</button>
  `;

  // Mostrar hasta 5 páginas centradas en la actual
  const delta = 2;
  const start = Math.max(1, page - delta);
  const end   = Math.min(pages, page + delta);

  if (start > 1) html += `<button class="page-btn" data-page="1">1</button>${start > 2 ? '<span style="color:var(--muted);padding:0 .3rem">…</span>' : ''}`;

  for (let i = start; i <= end; i++) {
    html += `<button class="page-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }

  if (end < pages) html += `${end < pages - 1 ? '<span style="color:var(--muted);padding:0 .3rem">…</span>' : ''}<button class="page-btn" data-page="${pages}">${pages}</button>`;

  html += `<button class="page-btn" data-page="${page + 1}" ${page === pages ? 'disabled' : ''}>Sig. ›</button>`;

  pagination.innerHTML = html;
}

// ── Cargar datos desde la API ────────────────────────────────
async function loadData() {
  tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--muted)">Cargando…</td></tr>';

  try {
    const { data, pagination: p } = await fetchDistritos(state.page, state.limit, state.search);

    state.total = p.totalRecords;
    state.pages = p.totalPages;

    badgeTotal.textContent = `${p.totalRecords} registro${p.totalRecords !== 1 ? 's' : ''}`;

    renderTable(data);
    renderPagination();
  } catch (err) {
    tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--danger)">${err.message}</td></tr>`;
  }
}

// ── Buscador con debounce ────────────────────────────────────
let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.search = searchInput.value.trim();
    state.page   = 1;
    loadData();
  }, 400);
});

// ── Paginación ───────────────────────────────────────────────
pagination.addEventListener('click', e => {
  const btn = e.target.closest('.page-btn');
  if (!btn || btn.disabled) return;
  state.page = parseInt(btn.dataset.page);
  loadData();
});

// ── Acciones en tabla (Edit / Delete) ───────────────────────
tableBody.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const { action, id, nom, cod } = btn.dataset;

  if (action === 'edit') {
    editId.value  = id;
    editNom.value = nom;
    editCod.value = cod;
    editSup.value = btn.dataset.sup;
    editPob.value = btn.dataset.pob;
    modalOverlay.classList.add('open');
  }

  if (action === 'delete') {
    if (!confirm(`¿Eliminar el distrito con ID ${id}?`)) return;
    handleDelete(id);
  }
});

async function handleDelete(id) {
  try {
    await deleteDistrito(id);
    showToast('Distrito eliminado.', 'success');
    // Si era el último de la página, retroceder una página
    if (state.page > 1 && tableBody.querySelectorAll('tr').length === 1) state.page--;
    loadData();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Modal de edición ─────────────────────────────────────────
btnCancelModal.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) modalOverlay.classList.remove('open'); });

btnSaveModal.addEventListener('click', async () => {
  const nom = editNom.value.trim();
  const cod = editCod.value.trim();
  const sup = editSup.value.trim();
  const pob = editPob.value;
  if (!nom || !cod || !sup || pob === '') { showToast('Completa todos los campos.', 'error'); return; }

  try {
    await updateDistrito(editId.value, { nom_dis: nom, cod_postal: cod, supervision: sup, poblacion: parseInt(pob) });
    modalOverlay.classList.remove('open');
    showToast('Distrito actualizado.', 'success');
    loadData();
  } catch (err) {
    showToast(err.message, 'error');
  }
});

// ── Toast ────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className   = `show ${type}`;
  setTimeout(() => { toast.className = ''; }, 3000);
}

// ── Init ─────────────────────────────────────────────────────
loadData();
