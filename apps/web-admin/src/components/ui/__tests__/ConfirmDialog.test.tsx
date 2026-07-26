import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ConfirmDialog } from '../confirm-dialog'

describe('ConfirmDialog', () => {
  it('renders content correctly when open', () => {
    const handleOpenChange = vi.fn()
    const handleConfirm = vi.fn()

    render(
      <ConfirmDialog
        isOpen={true}
        onOpenChange={handleOpenChange}
        title="Konfirmasi Aksi"
        description="Apakah Anda yakin ingin melakukan ini?"
        confirmText="Yakin"
        cancelText="Batal"
        onConfirm={handleConfirm}
      />
    )

    expect(screen.getByText('Konfirmasi Aksi')).toBeInTheDocument()
    expect(screen.getByText('Apakah Anda yakin ingin melakukan ini?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Yakin' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Batal' })).toBeInTheDocument()
  })

  it('does not render when closed', () => {
    const handleOpenChange = vi.fn()
    const handleConfirm = vi.fn()

    render(
      <ConfirmDialog
        isOpen={false}
        onOpenChange={handleOpenChange}
        title="Konfirmasi Aksi"
        description="Apakah Anda yakin?"
        onConfirm={handleConfirm}
      />
    )

    expect(screen.queryByText('Konfirmasi Aksi')).not.toBeInTheDocument()
  })

  it('triggers onConfirm and closes dialog when confirm button is clicked', async () => {
    const handleOpenChange = vi.fn()
    const handleConfirm = vi.fn().mockResolvedValue(undefined)

    render(
      <ConfirmDialog
        isOpen={true}
        onOpenChange={handleOpenChange}
        title="Konfirmasi Aksi"
        description="Apakah Anda yakin?"
        confirmText="Konfirmasi"
        onConfirm={handleConfirm}
      />
    )

    const confirmBtn = screen.getByRole('button', { name: 'Konfirmasi' })
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(handleConfirm).toHaveBeenCalledTimes(1)
      expect(handleOpenChange).toHaveBeenCalledWith(false)
    })
  })

  it('renders loading state and disables buttons when loading is true', () => {
    const handleOpenChange = vi.fn()
    const handleConfirm = vi.fn()

    render(
      <ConfirmDialog
        isOpen={true}
        onOpenChange={handleOpenChange}
        title="Konfirmasi Aksi"
        description="Apakah Anda yakin?"
        confirmText="Konfirmasi"
        loading={true}
        onConfirm={handleConfirm}
      />
    )

    const confirmBtn = screen.getByRole('button', { name: 'Memproses...' })
    const cancelBtn = screen.getByRole('button', { name: 'Batal' })

    expect(confirmBtn).toBeDisabled()
    expect(cancelBtn).toBeDisabled()
  })
})
