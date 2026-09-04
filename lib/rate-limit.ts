// In-memory sliding window rate limiter for API protection

interface RateLimitRecord {
  count: number
  resetTime: number
}

const ipBuckets = new Map<string, RateLimitRecord>()

// Clean up expired buckets periodically
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [key, record] of ipBuckets.entries()) {
      if (now > record.resetTime) {
        ipBuckets.delete(key)
      }
    }
  }, 60000)
}

export function checkRateLimit(
  identifier: string,
  limit: number = 15,
  windowMs: number = 60000
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now()
  const record = ipBuckets.get(identifier)

  if (!record || now > record.resetTime) {
    ipBuckets.set(identifier, { count: 1, resetTime: now + windowMs })
    return { success: true, remaining: limit - 1, reset: now + windowMs }
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0, reset: record.resetTime }
  }

  record.count += 1
  return { success: true, remaining: limit - record.count, reset: record.resetTime }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  const realIp = req.headers.get('x-real-ip')
  if (realIp) {
    return realIp.trim()
  }
  return '127.0.0.1'
}
