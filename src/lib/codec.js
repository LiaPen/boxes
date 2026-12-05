import LZString from 'lz-string';

// Datele călătoresc în partea „#” a linkului: nu ajung pe niciun server,
// așa că aplicația nu are nevoie de bază de date.

export function encode(obj) {
  return LZString.compressToEncodedURIComponent(JSON.stringify(obj));
}

export function decode(str) {
  if (!str) return null;
  try {
    const json = LZString.decompressFromEncodedURIComponent(str);
    return json ? JSON.parse(json) : null;
  } catch {
    return null;
  }
}

export function readHashParam(key) {
  const hash = window.location.hash.replace(/^#/, '');
  const params = new URLSearchParams(hash);
  return params.get(key);
}

export function baseUrl() {
  return window.location.origin;
}

export function buildBoxesLink(config) {
  return `${baseUrl()}/cutii#d=${encode(config)}`;
}

export function buildAnswerLink(answer) {
  return `${baseUrl()}/raspuns#r=${encode(answer)}`;
}

// 0722 123 456 → 40722123456 (format pentru wa.me)
export function normalizePhone(raw) {
  let digits = (raw || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith('0')) digits = '4' + digits;
  return digits;
}

// Acceptă fie ID-ul Formspree (ex: xyzabcd), fie linkul întreg
export function normalizeFormspree(raw) {
  const v = (raw || '').trim();
  const m = v.match(/formspree\.io\/f\/([A-Za-z0-9]+)/);
  if (m) return m[1];
  return v.replace(/[^A-Za-z0-9]/g, '');
}

export function storageGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stocarea poate lipsi (mod privat) — nu e grav */
  }
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
}
