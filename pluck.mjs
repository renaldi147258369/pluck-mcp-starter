#!/usr/bin/env node
/**
 * pluck.mjs — tiny zero-dependency CLI for the Pluck live APIs.
 *
 * Uses Pluck's free preview endpoints under /api/v1/* (same data as the
 * paid /api/x402/* endpoints, which settle per call in Base USDC via
 * x402 v2, or on Tempo via MPP). No API key and no wallet needed here.
 *
 * Usage:
 *   node pluck.mjs url-markdown https://example.com
 *   node pluck.mjs score-hook "Stop buying bitter matcha"
 *   node pluck.mjs domain-intel plucklive.com
 *   node pluck.mjs seo-audit https://plucklive.com/agents
 */
const BASE = process.env.PLUCK_BASE ?? "https://plucklive.com";

const routes = {
  "url-markdown": (a) => `/api/v1/url-markdown?url=${encodeURIComponent(a)}`,
  "score-hook": (a) => `/api/v1/score-hook?hook=${encodeURIComponent(a)}`,
  "domain-intel": (a) => `/api/v1/domain-intel?domain=${encodeURIComponent(a)}`,
  "seo-audit": (a) => `/api/v1/seo-meta-audit?url=${encodeURIComponent(a)}`,
};

const [cmd, ...rest] = process.argv.slice(2);
const arg = rest.join(" ");
if (!routes[cmd] || !arg) {
  console.error("Usage: node pluck.mjs <url-markdown|score-hook|domain-intel|seo-audit> <value>");
  process.exit(2);
}

const res = await fetch(BASE + routes[cmd](arg));
const body = await res.text();
if (!res.ok) {
  console.error(`Pluck API error ${res.status}: ${body.slice(0, 400)}`);
  process.exit(1);
}
console.log(JSON.stringify(JSON.parse(body), null, 2));
