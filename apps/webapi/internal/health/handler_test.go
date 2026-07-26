package health

import (
	"net/http"
	"testing"

	"github.com/gofiber/fiber/v3"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestLivenessCheck(t *testing.T) {
	app := fiber.New()
	handler := NewHealthHandler(nil)

	app.Get("/healthz", handler.LivenessCheck)

	req, err := http.NewRequest("GET", "/healthz", nil)
	require.NoError(t, err)

	resp, err := app.Test(req)
	require.NoError(t, err)
	defer resp.Body.Close()

	assert.Equal(t, fiber.StatusOK, resp.StatusCode)
}

func TestReadinessCheck_NilDB(t *testing.T) {
	app := fiber.New()
	handler := NewHealthHandler(nil)

	app.Get("/readyz", handler.ReadinessCheck)

	req, err := http.NewRequest("GET", "/readyz", nil)
	require.NoError(t, err)

	resp, err := app.Test(req)
	require.NoError(t, err)
	defer resp.Body.Close()

	assert.Equal(t, fiber.StatusServiceUnavailable, resp.StatusCode)
}
