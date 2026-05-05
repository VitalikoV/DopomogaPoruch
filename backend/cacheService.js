import NodeCache from 'node-cache'

// Cache configuration: 15 minutes standard, 1 hour for errors
const cache = new NodeCache({ stdTTL: 900, checkperiod: 120 })

export const CACHE_KEYS = {
  ORGANIZATIONS: 'organizations',
  LABELS: 'labels',
}

/**
 * Get data from cache
 */
export const getFromCache = (key) => {
  return cache.get(key)
}

/**
 * Set data to cache
 */
export const setToCache = (key, data, ttl = 900) => {
  cache.set(key, data, ttl)
}

/**
 * Clear cache
 */
export const clearCache = (key) => {
  if (key) {
    cache.del(key)
  } else {
    cache.flushAll()
  }
}

/**
 * Get cache statistics
 */
export const getCacheStats = () => {
  return cache.getStats()
}
