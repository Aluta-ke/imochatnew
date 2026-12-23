const FREE = 3;
const MAX_AGE = 60 * 60 * 24 * 400;
const COOKIE = "imochat_quota_v2";
const SECRET_FALLBACK = "imochat-global-chat-quota-v1";

function secretOf(env) {
  return (env && env.IMOCHAT_QUOTA_SECRET) || SECRET_FALLBACK;
}

function b64url(bytes) {
  let bin = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromB64url(value) {
  const pad = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = pad + "===".slice((pad.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

async function sign(sent, secret) {
  const body = b64url(new TextEncoder().encode(JSON.stringify({ v: 1, sent: sent })));
  const key = await hmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return body + "." + b64url(sig);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function readToken(token, secret) {
  if (!token || token.indexOf(".") < 1) return 0;
  const parts = token.split(".");
  const key = await hmacKey(secret);
  const expected = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(parts[0])));
  let given;
  try {
    given = fromB64url(parts[1]);
  } catch (err) {
    return 0;
  }
  if (!timingSafeEqual(given, expected)) return 0;
  try {
    const data = JSON.parse(new TextDecoder().decode(fromB64url(parts[0])));
    const sent = Math.floor(Number(data.sent));
    if (!isFinite(sent) || sent < 0) return 0;
    return Math.min(FREE, sent);
  } catch (err) {
    return 0;
  }
}

function cookieValue(header) {
  const bits = String(header || "").split(";");
  for (let i = 0; i < bits.length; i++) {
    const part = bits[i].trim();
    if (part.indexOf(COOKIE + "=") === 0) return decodeURIComponent(part.slice(COOKIE.length + 1));
  }
  return "";
}

function clampClient(value) {
  const sent = Math.floor(Number(value));
  if (!isFinite(sent) || sent < 0) return 0;
  return Math.min(FREE, sent);
}

async function readBody(request) {
  if (request.method === "GET" || request.method === "OPTIONS") return {};
  try {
    return await request.json();
  } catch (err) {
    return {};
  }
}

function json(status, payload, token, secure) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (token) {
    headers["set-cookie"] = COOKIE + "=" + encodeURIComponent(token) + "; Path=/; Max-Age=" + MAX_AGE + "; HttpOnly; SameSite=Lax" + (secure ? "; Secure" : "");
  }
  return new Response(JSON.stringify(payload), { status: status, headers: headers });
}

async function handle(context) {
  const request = context.request;
  const secret = secretOf(context.env);
  const secure = new URL(request.url).protocol === "https:";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  }
  if (request.method !== "POST" && request.method !== "GET") {
    return json(405, { error: "Method not allowed" });
  }

  const body = await readBody(request);
  const current = Math.max(await readToken(cookieValue(request.headers.get("cookie")), secret), clampClient(body && body.sent));
  const action = body && body.action;

  if (request.method === "GET" || action === "status" || action === "sync") {
    const token = await sign(current, secret);
    return json(200, { sent: current, remaining: FREE - current, allowed: current < FREE }, token, secure);
  }
  if (action !== "send") {
    return json(400, { error: "Unknown action" });
  }
  if (current >= FREE) {
    return json(403, { sent: FREE, remaining: 0, allowed: false }, await sign(FREE, secret), secure);
  }
  const next = current + 1;
  return json(200, { sent: next, remaining: FREE - next, allowed: true }, await sign(next, secret), secure);
}

export async function onRequest(context) {
  return handle(context);
}
