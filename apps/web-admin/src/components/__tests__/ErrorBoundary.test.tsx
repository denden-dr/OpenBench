import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ErrorBoundary from '../ErrorBoundary'

// Component that throws an error during rendering
const CrashyComponent = () => {
  throw new Error('Simulasi crash runtime komponen')
}

// Normal working component
const SafeComponent = () => <div>Aplikasi Berjalan Normal</div>

describe('ErrorBoundary', () => {
  let consoleErrorMock: any

  beforeEach(() => {
    // Mock console.error to prevent test runner log clutter
    consoleErrorMock = vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    consoleErrorMock.mockRestore()
  })

  it('renders children normal when no error occurs', () => {
    render(
      <ErrorBoundary>
        <SafeComponent />
      </ErrorBoundary>
    )

    expect(screen.getByText('Aplikasi Berjalan Normal')).toBeInTheDocument()
    expect(screen.queryByText('Terjadi Kesalahan Sistem')).not.toBeInTheDocument()
  })

  it('catches render errors and displays recovery UI with error message', () => {
    render(
      <ErrorBoundary>
        <CrashyComponent />
      </ErrorBoundary>
    )

    expect(screen.getByText('Terjadi Kesalahan Sistem')).toBeInTheDocument()
    expect(
      screen.getByText('Aplikasi mengalami kesalahan yang tidak terduga saat memuat halaman ini.')
    ).toBeInTheDocument()
    expect(screen.getByText(/Simulasi crash runtime komponen/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Muat Ulang Halaman' })).toBeInTheDocument()
  })

  it('resets error state and reloads window when reload button is clicked', () => {
    const reloadMock = vi.fn()
    vi.stubGlobal('location', {
      ...window.location,
      reload: reloadMock,
    })

    render(
      <ErrorBoundary>
        <CrashyComponent />
      </ErrorBoundary>
    )

    const reloadBtn = screen.getByRole('button', { name: 'Muat Ulang Halaman' })
    fireEvent.click(reloadBtn)

    expect(reloadMock).toHaveBeenCalledTimes(1)
    vi.unstubAllGlobals()
  })
})
