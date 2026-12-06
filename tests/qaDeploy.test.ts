import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { createApiApp, resolveTrustProxy } from '../server/app.ts';
import { InMemoryRateLimiter } from '../server/rateLimit.ts';
import { buildRuleOnlyResponse } from '../shared/scoring.ts';

async function withServer(
  options: Parameters<typeof createApiApp>[0],
  fn: (baseUrl: string) => Promise<void>,
) {
  const app = createApiApp(options);
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

test('Reverse proxy IP identification isolates visitors, blocks spoofed leftmost X-Forwarded-For, and respects trustProxy=false', async () => {
  assert.equal(resolveTrustProxy(undefined), 'loopback, linklocal, uniquelocal');
  assert.equal(resolveTrustProxy('false'), false);
  assert.equal(resolveTrustProxy('0'), false);
  assert.equal(resolveTrustProxy('1'), 1);
  assert.equal(resolveTrustProxy('2'), 2);

  // Behind loopback/private reverse proxy: distinct public IPs get separate buckets,
  // and rotating a spoofed leftmost X-Forwarded-For IP cannot bypass the bucket for the rightmost public IP.
  await withServer(
    {
      rateLimiter: new InMemoryRateLimiter(2, 60_000),
      analyzer: async () => ({ ok: false, reason: 'Proxy IP test' }),
    },
    async (baseUrl) => {
      const send = (xff: string) =>
        fetch(`${baseUrl}/api/analyze`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Forwarded-For': xff,
          },
          body: JSON.stringify({
            mode: 'message',
            content: 'Hello checking proxy rate limit.',
            language: 'en',
          }),
        });

      // Visitor A (203.0.113.10) spoofs different leftmost IPs behind the proxy
      assert.equal((await send('198.51.100.1, 203.0.113.10')).status, 200);
      assert.equal((await send('198.51.100.2, 203.0.113.10')).status, 200);
      // 3rd request from Visitor A MUST hit 429 even with a new spoofed leftmost IP
      assert.equal((await send('198.51.100.3, 203.0.113.10')).status, 429);

      // Visitor B (203.0.113.20) behind the same proxy still gets their own full bucket
      assert.equal((await send('203.0.113.20')).status, 200);
      assert.equal((await send('203.0.113.20')).status, 200);
      assert.equal((await send('203.0.113.20')).status, 429);
    },
  );

  // With trustProxy: false (direct exposure), X-Forwarded-For is ignored completely
  await withServer(
    {
      trustProxy: false,
      rateLimiter: new InMemoryRateLimiter(1, 60_000),
      analyzer: async () => ({ ok: false, reason: 'Direct exposure test' }),
    },
    async (baseUrl) => {
      const r1 = await fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Forwarded-For': '203.0.113.50',
        },
        body: JSON.stringify({
          mode: 'message',
          content: 'Direct check 1.',
          language: 'en',
        }),
      });
      assert.equal(r1.status, 200);

      const r2 = await fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Forwarded-For': '203.0.113.51',
        },
        body: JSON.stringify({
          mode: 'message',
          content: 'Direct check 2.',
          language: 'en',
        }),
      });
      assert.equal(r2.status, 429);
    },
  );
});

test('Oversized JSON body (>32KB) returns clean JSON 413 with security headers and no stack trace', async () => {
  await withServer(
    {
      rateLimiter: new InMemoryRateLimiter(10, 60_000),
      analyzer: async () => ({ ok: false, reason: 'Size test' }),
    },
    async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'message',
          content: 'x'.repeat(36_000),
          language: 'en',
        }),
      });
      assert.equal(res.status, 413);
      assert.equal(res.headers.get('x-powered-by'), null);
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      const text = await res.text();
      assert.ok(!text.includes('node_modules'));
      assert.ok(!text.includes('PayloadTooLargeError'));
      const parsed = JSON.parse(text) as { error?: string };
      assert.ok(typeof parsed.error === 'string' && parsed.error.length > 0);
    },
  );
});

test('URL parser handles trailing-dot FQDNs and bracketed IPv6 hosts without bypassing URL rules', () => {
  const trailingDot = buildRuleOnlyResponse(
    {
      mode: 'link',
      language: 'en',
      content: 'http://sbi-verify.example.xyz./login',
    },
    'unavailable',
  ).response;
  assert.ok(trailingDot.detect.ruleScore >= 50);
  assert.equal(trailingDot.detect.verdict, 'Likely scam');
  assert.ok(
    trailingDot.explain.ruleFindings.some((f) => f.ruleId === 'url_lookalike_brand'),
  );
  assert.ok(
    trailingDot.explain.ruleFindings.some((f) => f.ruleId === 'url_odd_tld'),
  );

  const ipv6 = buildRuleOnlyResponse(
    {
      mode: 'link',
      language: 'en',
      content: 'http://[2001:db8::1]/login',
    },
    'unavailable',
  ).response;
  assert.ok(
    ipv6.explain.ruleFindings.some((f) => f.ruleId === 'url_ip_host'),
  );
  assert.ok(ipv6.detect.ruleScore >= 30);
});

test('package.json declares Node 22.6+ engine requirement matching native TypeScript start script', () => {
  const pkgPath = path.resolve(process.cwd(), 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as {
    engines?: { node?: string };
    scripts?: { start?: string };
  };
  assert.equal(pkg.scripts?.start, 'node server.ts');
  assert.equal(pkg.engines?.node, '>=22.6.0');
});
