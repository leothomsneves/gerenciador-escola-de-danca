import { listModalities, updateModality } from './modalities.js';
import { createModality } from './modalities.js';
import { setModalityActive } from './modalities.js';

const modalityForm = document.getElementById('modality-form');
const modalityName = document.getElementById('modality-name');
const modalityDescription = document.getElementById('modality-description');
const btnCancelEdit = document.getElementById('cancelEdit-btn');
const modalityMessage = document.getElementById('modality-message');
const modalityButton = document.getElementById('modality-btn');
let editingModalityId = null;

export function renderModalities() {
  const list = document.getElementById('modality-list');
  list.innerHTML = '';
  const modalities = listModalities();
  if (modalities.length === 0) {
    const noModality = document.createElement('li');
    noModality.textContent = 'Nenhuma modalidade cadastrada.';
    list.appendChild(noModality);
    return;
  }
  modalities.forEach((modality) => {
    const renderedModality = document.createElement('li');
    const hasDescription =
      modality.description === '' ? '' : `- ${modality.description}`;
    const isActive = modality.active ? '' : '(Inativa)';
    renderedModality.textContent = `${modality.name} ${hasDescription} ${isActive}`;
    const btnEdit = document.createElement('button');
    btnEdit.textContent = 'Editar';
    btnEdit.type = 'button';
    renderedModality.appendChild(btnEdit);
    btnEdit.addEventListener('click', () => {
      modalityName.value = modality.name;
      modalityDescription.value = modality.description;
      modalityButton.textContent = 'Salvar Edição';
      editingModalityId = modality.id;
      btnCancelEdit.hidden = false;
    });
    const btnActive = document.createElement('button');
    btnActive.textContent = modality.active ? 'Inativar' : 'Reativar';
    btnActive.type = 'button';
    renderedModality.appendChild(btnActive);
    btnActive.addEventListener('click', () => {
      const result = setModalityActive(modality.id, !modality.active);
      if (!result.ok) {
        modalityMessage.textContent = result.error;
        return;
      } else {
        if (modality.active) {
          modalityMessage.textContent = `Modalidade ${modality.name} inativada`;
        } else {
          modalityMessage.textContent = `Modalidade ${modality.name} reativada`;
        }
        renderModalities();
      }
    });
    list.appendChild(renderedModality);
  });
}

btnCancelEdit.addEventListener('click', () => {
  modalityForm.reset();
  editingModalityId = null;
  modalityButton.textContent = 'Cadastrar modalidade';
  btnCancelEdit.hidden = true;
});

modalityForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const result = editingModalityId
    ? updateModality(
        editingModalityId,
        modalityName.value,
        modalityDescription.value
      )
    : createModality(modalityName.value, modalityDescription.value);
  if (!result.ok) {
    modalityMessage.textContent = result.error;
    return;
  } else {
    modalityMessage.textContent = editingModalityId
      ? 'Modalidade editada com sucesso.'
      : 'Modalidade cadastrada com sucesso.';
    editingModalityId = null;
    modalityButton.textContent = 'Cadastrar modalidade';
    btnCancelEdit.hidden = true;
    modalityForm.reset();
    renderModalities();
  }
});

renderModalities();
