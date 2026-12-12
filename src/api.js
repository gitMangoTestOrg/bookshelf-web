export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export function createApiClient({ baseUrl, fetch: doFetch = globalThis.fetch }) {
  const root = String(baseUrl).replace(/\/$/, '');

  async function request(path) {
    const res = await doFetch(root + path);
    if (res.ok) return res.json();
    const text = await res.text();
    let body = null;
    try {
      body = JSON.parse(text);
    } catch {
      // not JSON: the fallback message below applies
    }
    const err = body?.error ?? {};
    throw new ApiError(res.status, err.code ?? null, err.message ?? `Request failed with status ${res.status}`);
  }

  return {
    listBooks(params = {}) {
      const qs = new URLSearchParams();
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null && value !== "") qs.set(key, String(value));
      }
      const s = qs.toString();
      return request(`/books${s ? `?${s}` : ''}`);
    },
    getBook(id) {
      return request(`/books/${encodeURIComponent(id)}`);
    },
  };
}
