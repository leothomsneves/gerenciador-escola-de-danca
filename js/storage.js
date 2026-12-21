export function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

export function readList(key) {
  const item = localStorage.getItem(key)
    ? JSON.parse(localStorage.getItem(key))
    : [];
  return item;
}
