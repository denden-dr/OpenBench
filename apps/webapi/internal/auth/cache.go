package auth

import (
	"sync"
	"time"
)

// BlacklistCache is a thread-safe in-memory cache for blacklisted JTIs.
type BlacklistCache struct {
	mu    sync.RWMutex
	items map[string]time.Time
}

// NewBlacklistCache creates a new BlacklistCache and starts a background janitor to evict expired tokens.
func NewBlacklistCache() *BlacklistCache {
	c := &BlacklistCache{
		items: make(map[string]time.Time),
	}
	go c.startJanitor(1 * time.Minute)
	return c
}

// IsBlacklisted checks if the given JTI is in the blacklist.
func (c *BlacklistCache) IsBlacklisted(jti string) bool {
	c.mu.RLock()
	expiry, exists := c.items[jti]
	c.mu.RUnlock()

	if !exists {
		return false
	}

	if time.Now().After(expiry) {
		return false
	}

	return true
}

// SetBlacklisted adds a JTI to the blacklist with an expiry time.
func (c *BlacklistCache) SetBlacklisted(jti string, expiresAt time.Time) {
	c.mu.Lock()
	c.items[jti] = expiresAt
	c.mu.Unlock()
}

// startJanitor periodically removes expired tokens from the cache.
func (c *BlacklistCache) startJanitor(interval time.Duration) {
	ticker := time.NewTicker(interval)
	for range ticker.C {
		c.mu.Lock()
		now := time.Now()
		for jti, expiry := range c.items {
			if now.After(expiry) {
				delete(c.items, jti)
			}
		}
		c.mu.Unlock()
	}
}
