export function checkRequiredKeys(obj, keys = []) {
  const missing = keys.filter(k => obj == null || !(k in obj));
  return { ok: missing.length === 0, missing };
}
