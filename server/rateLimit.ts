export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

/**
 * Simple stateless-friendly in-memory sliding-window rate limiter per client IP.
 * Protects AI quota without persisting any user data or logging request payloads.
 */
export class InMemoryRateLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxKeys: number;

  constructor(maxRequests = 20, windowMs = 60_000, maxKeys = 2000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.maxKeys = maxKeys;
  }

  check(key: string, now = Date.now()): RateLimitDecision {
    const cutoff = now - this.windowMs;
    const existing = this.hits.get(key) ?? [];
    const recent = existing.filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterMs = Math.max(1000, oldest + this.windowMs - now);
      this.hits.set(key, recent);
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    recent.push(now);
    // Refresh insertion order for LRU-like eviction when bounded
    this.hits.delete(key);
    this.hits.set(key, recent);

    // Opportunistic expired cleanup + hard memory cap
    if (this.hits.size > this.maxKeys) {
      for (const [ip, timestamps] of this.hits.entries()) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          this.hits.delete(ip);
        }
      }
      while (this.hits.size > this.maxKeys) {
        const oldestKey = this.hits.keys().next().value;
        if (oldestKey === undefined) break;
        this.hits.delete(oldestKey);
      }
    }

    return { allowed: true, retryAfterSeconds: 0 };
  }
}
