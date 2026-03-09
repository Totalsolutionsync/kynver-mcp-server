/**
 * Thin fetch wrapper for Kynver API. Base URL from KYNVER_API_URL; optional Bearer from KYNVER_API_KEY.
 */

const baseUrl = process.env.KYNVER_API_URL ?? "https://kynver.com";
const apiKey = process.env.KYNVER_API_KEY ?? "";

function url(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const apiPath = p.startsWith("/api") ? p : `/api${p}`;
  return `${baseUrl.replace(/\/$/, "")}${apiPath}`;
}

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!res.ok) {
    let msg = text;
    try {
      const j = JSON.parse(text) as { error?: string; message?: string };
      msg = j.error ?? j.message ?? text;
    } catch {
      // use text as-is
    }
    throw new Error(msg || `HTTP ${res.status}`);
  }
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return text as unknown as T;
  }
}

export async function get<T = unknown>(path: string): Promise<T> {
  const res = await fetch(url(path), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
    },
  });
  return handleResponse<T>(res);
}

export async function post<T = unknown>(path: string, body: unknown): Promise<T> {
  const res = await fetch(url(path), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
    },
    body: JSON.stringify(body),
  });
  return handleResponse<T>(res);
}

export function hasApiKey(): boolean {
  return !!apiKey;
}

export function noApiKeyMessage(): string {
  return "No API key configured. Visit https://kynver.com/dashboard, navigate to your agent's Settings → API Keys, and copy your key. Then add KYNVER_API_KEY=<your-key> to your MCP server config.";
}
