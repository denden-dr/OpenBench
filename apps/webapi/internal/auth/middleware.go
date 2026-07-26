package auth

import (
	"fmt"
	"log/slog"
	"strings"
	"time"

	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/utils"
	"github.com/gofiber/fiber/v3"
	"github.com/golang-jwt/jwt/v5"
)

func RequireAuth(cfg *config.Config, queryRepo QueryRepository, cache ...*BlacklistCache) fiber.Handler {
	return func(c fiber.Ctx) error {
		var accessToken string
		authHeader := c.Get("Authorization")
		if len(authHeader) > 7 && strings.HasPrefix(authHeader, "Bearer ") {
			accessToken = authHeader[7:]
		} else {
			accessToken = c.Cookies("access_token")
		}

		if accessToken == "" {
			return utils.SendProblem(c, fiber.StatusUnauthorized, "/errors/unauthorized", "Unauthorized Access", "Access token is missing.")
		}

		token, err := jwt.Parse(accessToken, func(t *jwt.Token) (interface{}, error) {
			if _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
				return nil, fmt.Errorf("unexpected signing method: %v", t.Header["alg"])
			}
			return []byte(cfg.Auth.AccessSecret), nil
		}, jwt.WithIssuer("OpenBench"), jwt.WithAudience("OpenBench-Client"))

		if err != nil || !token.Valid {
			slog.WarnContext(c.Context(), "Access attempt with invalid token",
				slog.String("path", c.Path()),
				slog.String("method", c.Method()),
				slog.Any("error", err),
			)
			return utils.SendProblem(c, fiber.StatusUnauthorized, "/errors/unauthorized", "Unauthorized Access", "Access token is invalid or expired.")
		}

		claims, ok := token.Claims.(jwt.MapClaims)
		if !ok {
			return utils.SendProblem(c, fiber.StatusUnauthorized, "/errors/unauthorized", "Unauthorized Access", "Invalid token format.")
		}

		userID, ok := claims["sub"].(string)
		if !ok {
			return utils.SendProblem(c, fiber.StatusUnauthorized, "/errors/unauthorized", "Unauthorized Access", "User ID not found in token.")
		}

		jti, ok := claims["jti"].(string)
		if ok && jti != "" {
			var isBlacklisted bool
			var cacheObj *BlacklistCache
			if len(cache) > 0 && cache[0] != nil {
				cacheObj = cache[0]
				isBlacklisted = cacheObj.IsBlacklisted(jti)
			}

			if !isBlacklisted {
				var err error
				isBlacklisted, err = queryRepo.IsTokenBlacklisted(c.Context(), jti)
				if err != nil {
					slog.WarnContext(c.Context(), "Error checking blacklist in DB",
						slog.String("jti", jti),
						slog.Any("error", err),
					)
				}
				if isBlacklisted && cacheObj != nil {
					var expTime time.Time
					if expClaim, ok := claims["exp"].(float64); ok {
						expTime = time.Unix(int64(expClaim), 0)
					} else {
						expTime = time.Now().Add(15 * time.Minute)
					}
					cacheObj.SetBlacklisted(jti, expTime)
				}
			}

			if isBlacklisted {
				slog.WarnContext(c.Context(), "Access attempt with revoked token",
					slog.String("jti", jti),
					slog.String("path", c.Path()),
					slog.String("method", c.Method()),
				)
				return utils.SendProblem(c, fiber.StatusUnauthorized, "/errors/unauthorized", "Unauthorized Access", "Access token has been revoked.")
			}
		}

		role, _ := claims["role"].(string)

		c.Locals("userID", userID)
		c.Locals("userRole", role)

		return c.Next()
	}
}

func RequireRole(allowedRoles ...string) fiber.Handler {
	return func(c fiber.Ctx) error {
		userRole, ok := c.Locals("userRole").(string)
		if !ok || userRole == "" {
			return utils.SendProblem(c, fiber.StatusForbidden, "/errors/forbidden", "Forbidden Access", "Access denied: invalid role.")
		}

		for _, role := range allowedRoles {
			if userRole == role {
				return c.Next()
			}
		}

		slog.WarnContext(c.Context(), "Forbidden access attempt",
			slog.String("user_role", userRole),
			slog.String("path", c.Path()),
			slog.String("method", c.Method()),
		)

		return utils.SendProblem(c, fiber.StatusForbidden, "/errors/forbidden", "Forbidden Access", "Access denied: you do not have permission to access this resource.")
	}
}

