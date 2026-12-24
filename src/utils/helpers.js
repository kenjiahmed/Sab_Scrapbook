/** Simple deterministic string hash, used to seed "random-looking" but stable visuals. */
export function hashStr(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/** Deterministic slight rotation (-4deg to 4deg) so each card looks hand-pinned. */
export function rotationFor(id) {
  const h = hashStr(id);
  return (h % 9) - 4;
}

/** Deterministic tape color for a given card, from the current theme's palette. */
export function tapeColorFor(id, salt, tapeColors) {
  const h = hashStr(id + salt);
  return tapeColors[h % tapeColors.length];
}

export function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
