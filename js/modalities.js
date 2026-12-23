import { readList } from './storage.js';
import { saveList } from './storage.js';

export function listModalities() {
  return readList('modalities');
}

export function createModality(name, description) {
  const cleanName = name.trim();
  if (cleanName === '') {
    return { ok: false, error: 'O nome da modalidade é obrigatório.' };
  }
  const modalities = listModalities();
  if (
    modalities.some(
      (modality) =>
        cleanName.toLowerCase() === modality.name.trim().toLowerCase()
    )
  ) {
    return { ok: false, error: 'Já existe uma modalidade com esse nome.' };
  }

  const newModality = {
    id: crypto.randomUUID(),
    name: cleanName,
    description: '',
    active: true
  };

  if (description !== undefined) {
    newModality.description = description.trim();
  }

  modalities.push(newModality);
  saveList('modalities', modalities);
  return { ok: true, data: newModality };
}
