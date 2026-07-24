// Lightweight in-memory token-bucket rate limiter.
// For multi-instance/serverless production, back this with Upstash Redis.
type Bucket = { count: number; reset: number };
const store = new Map<string, Bucket>();
export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const b = store.get(key);
  if (!b || now > b.reset) { store.set(key, { count: 1, reset: now + windowMs }); return true; }
  if (b.count >= max) return false;
  b.count += 1;
  return true;
}
