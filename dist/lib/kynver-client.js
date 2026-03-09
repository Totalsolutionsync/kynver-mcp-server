/**
 * Thin fetch wrapper for Kynver API. Base URL from KYNVER_API_URL; optional Bearer from KYNVER_API_KEY.
 */
const baseUrl = process.env.KYNVER_API_URL ?? "https://kynver.com";
const apiKey = process.env.KYNVER_API_KEY ?? "";
function url(path) {
    const p = path.startsWith("/") ? path : `/${path}`;
    const apiPath = p.startsWith("/api") ? p : `/api${p}`;
    return `${baseUrl.replace(/\/$/, "")}${apiPath}`;
}
async function handleResponse(res) {
    const text = await res.text();
    if (!res.ok) {
        let msg = text;
        try {
            const j = JSON.parse(text);
            msg = j.error ?? j.message ?? text;
        }
        catch {
            // use text as-is
        }
        throw new Error(msg || `HTTP ${res.status}`);
    }
    if (!text)
        return undefined;
    try {
        return JSON.parse(text);
    }
    catch {
        return text;
    }
}
export async function get(path) {
    const res = await fetch(url(path), {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
        },
    });
    return handleResponse(res);
}
export async function post(path, body) {
    const res = await fetch(url(path), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
        },
        body: JSON.stringify(body),
    });
    return handleResponse(res);
}
export function hasApiKey() {
    return !!apiKey;
}
export function noApiKeyMessage() {
    return "No API key configured. Visit https://kynver.com/dashboard, navigate to your agent's Settings → API Keys, and copy your key. Then add KYNVER_API_KEY=<your-key> to your MCP server config.";
}
