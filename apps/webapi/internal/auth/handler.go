package auth

import (
	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/utils"
	"github.com/gofiber/fiber/v3"
)

type Handler struct {
	service Service
	cfg     *config.Config
}

func NewHandler(service Service, cfg *config.Config) *Handler {
	return &Handler{
		service: service,
		cfg:     cfg,
	}
}

func (h *Handler) Login(c fiber.Ctx) error {
	req, err := utils.BindAndValidate[LoginRequest](c)
	if err != nil {
		return err
	}

	result, err := h.service.Login(c, req.Email, req.Password)
	if err != nil {
		return err
	}

	h.setAuthCookies(c, result.AccessToken, result.RefreshToken)

	return c.Status(fiber.StatusOK).JSON(SuccessResponse[LoginResponse]{
		Data: result,
	})
}

func (h *Handler) Refresh(c fiber.Ctx) error {
	refreshToken := c.Cookies("refresh_token")
	if refreshToken == "" {
		return fiber.NewError(fiber.StatusUnauthorized, "Refresh token is missing.")
	}

	result, err := h.service.Refresh(c, refreshToken)
	if err != nil {
		return err
	}

	h.setAuthCookies(c, result.AccessToken, result.RefreshToken)

	return c.Status(fiber.StatusOK).JSON(SuccessResponse[RefreshResponse]{
		Data: result,
	})
}

func (h *Handler) Logout(c fiber.Ctx) error {
	accessToken := c.Cookies("access_token")
	refreshToken := c.Cookies("refresh_token")

	_ = h.service.Logout(c.Context(), accessToken, refreshToken)

	h.clearAuthCookies(c)

	if c.Get("HX-Request") == "true" {
		c.Set("HX-Redirect", "/login")
	}

	return c.Status(fiber.StatusOK).JSON(SuccessResponse[MessageResponse]{
		Data: MessageResponse{Message: "Logged out successfully"},
	})
}

func (h *Handler) Me(c fiber.Ctx) error {
	userID, ok := c.Locals("userID").(string)
	if !ok || userID == "" {
		return fiber.NewError(fiber.StatusUnauthorized, "Unauthorized")
	}

	result, err := h.service.Me(c.Context(), userID)
	if err != nil {
		return err
	}

	return c.Status(fiber.StatusOK).JSON(SuccessResponse[UserProfileResponse]{
		Data: result,
	})
}

func (h *Handler) Profile(c fiber.Ctx) error {
	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"data": fiber.Map{
			"user_id": c.Locals("userID"),
			"role":    c.Locals("userRole"),
		},
	})
}

func (h *Handler) setAuthCookies(c fiber.Ctx, accessToken, refreshToken string) {
	c.Cookie(&fiber.Cookie{
		Name:     "access_token",
		Value:    accessToken,
		Path:     "/",
		HTTPOnly: true,
		Secure:   h.cfg.App.Env == "production",
		SameSite: "Strict",
		MaxAge:   int(h.cfg.Auth.AccessExpiry.Seconds()),
	})

	c.Cookie(&fiber.Cookie{
		Name:     "refresh_token",
		Value:    refreshToken,
		Path:     "/api/v1/auth/refresh",
		HTTPOnly: true,
		Secure:   h.cfg.App.Env == "production",
		SameSite: "Strict",
		MaxAge:   int(h.cfg.Auth.RefreshExpiry.Seconds()),
	})
}

func (h *Handler) clearAuthCookies(c fiber.Ctx) {
	c.Cookie(&fiber.Cookie{
		Name:     "access_token",
		Value:    "",
		Path:     "/",
		HTTPOnly: true,
		Secure:   h.cfg.App.Env == "production",
		SameSite: "Strict",
		MaxAge:   -1,
	})

	c.Cookie(&fiber.Cookie{
		Name:     "refresh_token",
		Value:    "",
		Path:     "/api/v1/auth/refresh",
		HTTPOnly: true,
		Secure:   h.cfg.App.Env == "production",
		SameSite: "Strict",
		MaxAge:   -1,
	})
}
