const setItem = (key, value) => {
  if (typeof value === "object") {
    localStorage.setItem(key, JSON.stringify(value));
  } else {
    localStorage.setItem(key, value);
  }
};

const getItem = (key) => {
  const result = localStorage.getItem(key);
  if (result === null) return null;

  try {
    return JSON.parse(result); // اگر JSON باشد پارس می‌شود
  } catch (err) {
    return result; // اگر JSON نبود (مثل توکن)، همان string برگشت داده می‌شود
  }
};

const getItemGeneric = (key) => {
  return localStorage.getItem(key) ?? null;
};

const setItemGeneric = (key, value) => {
  localStorage.setItem(key, value);
};

const removeItem = (key) => {
  localStorage.removeItem(key);
};

const clearStorage = () => {
  localStorage.clear();
};

export {
  setItem,
  getItem,
  removeItem,
  clearStorage,
  setItemGeneric,
  getItemGeneric,
};
