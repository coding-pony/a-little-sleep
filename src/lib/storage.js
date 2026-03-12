import { createDefaultState, STORAGE_KEY } from "../data/seeds";

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function mergeDeep(base, incoming) {
  if (!isObject(base) || !isObject(incoming)) {
    return incoming ?? base;
  }

  const merged = { ...base };
  Object.entries(incoming).forEach(([key, value]) => {
    merged[key] = mergeDeep(base[key], value);
  });
  return merged;
}

export function loadStoredState() {
  const fallback = createDefaultState();
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      settings: mergeDeep(fallback.settings, parsed.settings),
    };
  } catch (error) {
    console.warn("Failed to parse SleepLog state:", error);
    return fallback;
  }
}

export function saveStoredState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
