const KEY = 'rauhnaechte-v1';

export const INIT = { wishes: [], locked: false, burned: [], lastBurn: null, offset: 0, final: false };

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...INIT, ...JSON.parse(raw) } : INIT;
  } catch (e) { return INIT; }
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}

// "today" in local time; offset lets you test by skipping days
export function dayStr(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString('en-CA');
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
