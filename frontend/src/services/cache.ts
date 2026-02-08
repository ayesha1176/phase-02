interface CacheEntry<T = any> {
  data: T;
  timestamp: number;
  expiry: number;
}

class CacheService {
  private cache: Map<string, CacheEntry> = new Map();
  private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds
  private readonly STORAGE_KEY = 'frontend_cache';

  constructor() {
    this.loadFromStorage();
  }

  /**
   * Load cache from localStorage on initialization
   */
  private loadFromStorage(): void {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          // Convert object back to Map
          this.cache = new Map(Object.entries(parsed));
        } catch (error) {
          console.warn('Failed to parse cache from storage:', error);
          // If parsing fails, initialize with empty cache
          this.cache = new Map();
        }
      }
    }
  }

  /**
   * Save cache to localStorage
   */
  private saveToStorage(): void {
    if (typeof window !== 'undefined') {
      try {
        // Convert Map to object for JSON serialization
        const obj: Record<string, CacheEntry> = {};
        for (const [key, value] of this.cache.entries()) {
          obj[key] = value;
        }
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(obj));
      } catch (error) {
        console.warn('Failed to save cache to storage:', error);
      }
    }
  }

  /**
   * Check if a cache entry exists and is still valid
   */
  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) {
      return false;
    }

    // Check if entry has expired
    if (Date.now() > entry.expiry) {
      this.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Get a value from cache
   */
  get<T = any>(key: string): T | null {
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    // Check if entry has expired
    if (Date.now() > entry.expiry) {
      this.delete(key);
      return null;
    }

    return entry.data;
  }

  /**
   * Set a value in cache with optional TTL
   */
  set<T = any>(key: string, value: T, ttl: number = this.DEFAULT_TTL): void {
    const timestamp = Date.now();
    const expiry = timestamp + ttl;

    const entry: CacheEntry<T> = {
      data: value,
      timestamp,
      expiry,
    };

    this.cache.set(key, entry);
    this.saveToStorage();
  }

  /**
   * Delete a specific key from cache
   */
  delete(key: string): boolean {
    const result = this.cache.delete(key);
    this.saveToStorage();
    return result;
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.cache.clear();
    this.saveToStorage();
  }

  /**
   * Clean up expired entries
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiry) {
        this.cache.delete(key);
      }
    }
    this.saveToStorage();
  }

  /**
   * Get cache statistics
   */
  stats(): { size: number; expiredCount: number; validCount: number } {
    const now = Date.now();
    let expiredCount = 0;
    let validCount = 0;

    for (const entry of this.cache.values()) {
      if (now > entry.expiry) {
        expiredCount++;
      } else {
        validCount++;
      }
    }

    return {
      size: this.cache.size,
      expiredCount,
      validCount,
    };
  }

  /**
   * Get all cache keys
   */
  keys(): string[] {
    return Array.from(this.cache.keys());
  }

  /**
   * Create a cache key from endpoint and params
   */
  createKey(endpoint: string, params?: Record<string, any>): string {
    if (!params) {
      return endpoint;
    }

    // Create a consistent string representation of params
    const paramStr = Object.keys(params)
      .sort()
      .map(key => `${key}=${params[key]}`)
      .join('&');

    return `${endpoint}?${paramStr}`;
  }
}

export const cacheService = new CacheService();
export type { CacheEntry };