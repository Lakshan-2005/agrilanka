// Short-lived, in-memory cache of validated service results. No records or
// credentials are persisted; a reload or explicit refresh fetches fresh data.
const TTL_MS = 2 * 60 * 1000
const MAX_ENTRIES = 128

interface CacheEntry {
  value: unknown
  expiresAt: number
}

const cache = new Map<string, CacheEntry>()
const pending = new Map<string, Promise<unknown>>()
let generation = 0

export async function loadDataset<T>(
  key: string,
  loader: () => Promise<T>,
  signal?: AbortSignal
): Promise<T> {
  signal?.throwIfAborted()

  const entry = cache.get(key)
  if (entry && entry.expiresAt > Date.now()) {
    return entry.value as T
  }
  cache.delete(key)

  // Only share in-flight requests that have no caller-owned abort signal.
  const existing = !signal && pending.get(key)
  if (existing) return existing as Promise<T>

  const startedGeneration = generation
  const request = loader()
  if (!signal) pending.set(key, request)

  try {
    const value = await request
    signal?.throwIfAborted()

    // Never cache failed, cancelled or invalidated requests.
    if (startedGeneration === generation) {
      if (cache.size >= MAX_ENTRIES) {
        const oldest = cache.keys().next().value
        if (oldest !== undefined) cache.delete(oldest)
      }
      cache.set(key, { value, expiresAt: Date.now() + TTL_MS })
    }

    return value
  } finally {
    if (pending.get(key) === request) pending.delete(key)
  }
}

export function invalidateDatasets(prefix: string) {
  generation++
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) cache.delete(key)
  }
  for (const key of pending.keys()) {
    if (key.startsWith(prefix)) pending.delete(key)
  }
}
