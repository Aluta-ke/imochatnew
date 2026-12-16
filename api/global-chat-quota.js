"use strict";

var crypto = require("crypto");

var FREE = 3;
var MAX_AGE = 60 * 60 * 24 * 400;
var COOKIE = "imochat_quota_v2";
var SECRET = process.env.IMOCHAT_QUOTA_SECRET || "imochat-global-chat-quota-v1";

function b64url(value) {
  return Buffer.from(value).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromB64url(value) {
  var pad = value.replace(/-/g, "+").replace(/_/g, "/");
  while (pad.length % 4) pad += "=";
  return Buffer.from(pad, "base64");
}

function sign(sent) {
  var body = b64url(JSON.stringify({ v: 1, sent: sent }));
  var sig = b64url(crypto.createHmac("sha256", SECRET).update(body).digest());
  return body + "." + sig;
}

function readToken(token) {
  if (!token || token.indexOf(".") < 1) return 0;
  var parts = token.split(".");
  var expected = b64url(crypto.createHmac("sha256", SECRET).update(parts[0]).digest());
  var given = Buffer.from(parts[1]);
  var check = Buffer.from(expected);
  if (given.length !== check.length || !crypto.timingSafeEqual(given, check)) return 0;
  try {
    var data = JSON.parse(fromB64url(parts[0]).toString("utf8"));
    var sent = Math.floor(Number(data.sent));
    if (!isFinite(sent) || sent < 0) return 0;
    return Math.min(FREE, sent);
  } catch (err) {
    return 0;
  }
}

function cookieSent(req) {
  var header = req.headers.cookie || "";
  var bits = header.split(";");
  for (var i = 0; i < bits.length; i++) {
    var part = bits[i].trim();
    if (part.indexOf(COOKIE + "=") === 0) return readToken(decodeURIComponent(part.slice(COOKIE.length + 1)));
  }
  return 0;
}

function clampClient(value) {
  var sent = Math.floor(Number(value));
  if (!isFinite(sent) || sent < 0) return 0;
  return Math.min(FREE, sent);
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  if (typeof req.body === "string") {
    try { return Promise.resolve(JSON.parse(req.body || "{}")); } catch (err) { return Promise.resolve({}); }
  }
  return new Promise(function (resolve) {
    var chunks = [];
    req.on("data", function (chunk) { chunks.push(chunk); });
    req.on("end", function () {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")); }
      catch (err) { resolve({}); }
    });
    req.on("error", function () { resolve({}); });
  });
}

function send(req, res, status, payload, token) {
  var proto = String((req.headers && req.headers["x-forwarded-proto"]) || "");
  var secure = proto.split(",")[0].trim() === "https";
  var cookie = COOKIE + "=" + encodeURIComponent(token) + "; Path=/; Max-Age=" + MAX_AGE + "; HttpOnly; SameSite=Lax" + (secure ? "; Secure" : "");
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "set-cookie": cookie
  });
  res.end(JSON.stringify(payload));
}

function quota(req, res) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "cache-control": "no-store" });
    res.end();
    return Promise.resolve();
  }
  if (req.method !== "POST" && req.method !== "GET") {
    res.writeHead(405, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return Promise.resolve();
  }
  return readBody(req).then(function (body) {
    var current = Math.max(cookieSent(req), clampClient(body && body.sent));
    var action = body && body.action;
    if (req.method === "GET" || action === "status" || action === "sync") {
      var token = sign(current);
      send(req, res, 200, { sent: current, remaining: FREE - current, allowed: current < FREE }, token);
      return;
    }
    if (action !== "send") {
      res.writeHead(400, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Unknown action" }));
      return;
    }
    if (current >= FREE) {
      send(req, res, 403, { sent: FREE, remaining: 0, allowed: false }, sign(FREE));
      return;
    }
    var next = current + 1;
    send(req, res, 200, { sent: next, remaining: FREE - next, allowed: true }, sign(next));
  });
}

module.exports = quota;
module.exports.FREE = FREE;
module.exports.readToken = readToken;
module.exports.sign = sign;
