const API_BASE = import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' &&
  (window.location.port === '5173' || window.location.port === '4173')
    ? ''
    : typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:8787'
      : '');

export function apiUrl(path: string) {
  return `${API_BASE}${path}`;
}
