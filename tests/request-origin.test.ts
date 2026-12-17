import test from "node:test";
import assert from "node:assert/strict";
import { isSameOriginRequest } from "../lib/security/request-origin.ts";

test("requests without Origin are allowed", () => {
  assert.equal(isSameOriginRequest(new Request("https://example.com/api", { headers: { host: "example.com" } })), true);
});

test("matching Origin and Host are allowed", () => {
  assert.equal(isSameOriginRequest(new Request("https://example.com/api", {
    method: "POST",
    headers: { origin: "https://example.com", host: "example.com" },
  })), true);
});

test("cross-origin requests are rejected", () => {
  assert.equal(isSameOriginRequest(new Request("https://example.com/api", {
    method: "POST",
    headers: { origin: "https://evil.example", host: "example.com" },
  })), false);
});

test("malformed Origin is rejected", () => {
  assert.equal(isSameOriginRequest(new Request("https://example.com/api", {
    method: "POST",
    headers: { origin: "not a url", host: "example.com" },
  })), false);
});
