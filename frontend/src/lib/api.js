const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export function apiUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function apiFetchJson(path, options = {}) {
  const res = await fetch(apiUrl(path), options);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!res.ok) {
    const error =
      data?.error ||
      (res.status === 404
        ? "Backend API unavailable (HTTP 404). Ensure the Django backend is deployed on Render (https://styleshift-backend.onrender.com) or running locally on port 8000."
        : `Backend request failed (HTTP ${res.status}).`);
    return { ok: false, status: res.status, data, error };
  }

  return { ok: true, status: res.status, data, error: null };
}
