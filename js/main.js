import { listModalities } from './modalities.js';
import { createModality } from './modalities.js';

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
    list.appendChild(renderedModality);
  });
}

const modalityForm = document.getElementById('modality-form');
const modalityName = document.getElementById('modality-name');
const modalityDescription = document.getElementById('modality-description');
const modalityMessage = document.getElementById('modality-message');
modalityForm.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const result = createModality(modalityName.value, modalityDescription.value);
  if (!result.ok) {
    modalityMessage.textContent = result.error;
    return;
  } else {
    modalityMessage.textContent = 'Modalidade cadastrada com sucesso.';
    modalityForm.reset();
    renderModalities();
  }
});

renderModalities();
