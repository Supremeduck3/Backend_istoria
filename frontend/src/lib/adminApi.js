const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001").replace(/\/+$/, "");

export async function requestApi({ path, method = "GET", token, body }) {
  const headers = {};

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const responseText = await response.text();
  let payload = null;

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      throw new Error(`A API retornou uma resposta inválida (HTTP ${response.status}).`);
    }
  }

  if (!response.ok) {
    throw new Error(payload?.error || payload?.message || `Falha na API (HTTP ${response.status}).`);
  }

  return payload;
}
