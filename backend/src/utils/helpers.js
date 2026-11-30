// Average of a list of rating rows -> number with 1 decimal, or null
exports.avg = (ratings) =>
  ratings.length
    ? Math.round((ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length) * 10) / 10
    : null;

// Turns "asc"/"desc" from the URL into a safe value
exports.dir = (order) => (order === 'desc' ? 'desc' : 'asc');

// Sorts an array of objects by a key, only if the key is allowed
exports.sortList = (list, allowed, sortBy, order, fallback) => {
  const key = allowed.includes(sortBy) ? sortBy : fallback;
  const m = order === 'desc' ? -1 : 1;
  const cmp = (a, b) =>
    typeof a === 'string' ? a.localeCompare(b, undefined, { sensitivity: 'base' }) : a - b;
  return [...list].sort((a, b) => m * cmp(a[key] ?? 0, b[key] ?? 0));
};