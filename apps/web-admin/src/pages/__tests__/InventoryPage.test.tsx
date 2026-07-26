import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import InventoryPage from '../InventoryPage'
import { inventoryService } from '@/services/inventoryService'
import { toast } from '@/stores/toastStore'
import type { Product } from '@/types/pos'

vi.mock('@/services/inventoryService', () => ({
  inventoryService: {
    getProducts: vi.fn(),
    deleteProduct: vi.fn(),
  },
}))

vi.mock('@/stores/toastStore', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('InventoryPage', () => {
  const mockProducts: Product[] = [
    {
      id: 'p-1',
      name: 'Tempered Glass iPhone',
      price: 50000,
      stock: 10,
      created_at: '2026-07-22T10:00:00Z',
    },
    {
      id: 'p-2',
      name: 'Casing Samsung S23',
      price: 75000,
      stock: 3,
      created_at: '2026-07-22T11:00:00Z',
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading state initially and fetches products', async () => {
    vi.mocked(inventoryService.getProducts).mockResolvedValueOnce({
      data: mockProducts,
      meta: { limit: 50 },
    })

    render(<InventoryPage />)

    expect(screen.getByText('Memuat produk...')).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText('Tempered Glass iPhone')).toBeInTheDocument()
      expect(screen.getByText('Casing Samsung S23')).toBeInTheDocument()
    })

    expect(inventoryService.getProducts).toHaveBeenCalled()
  })

  it('renders error state and retry button when fetching products fails', async () => {
    vi.mocked(inventoryService.getProducts).mockRejectedValueOnce(new Error('Koneksi internet bermasalah'))

    render(<InventoryPage />)

    await waitFor(() => {
      expect(screen.getByText('Koneksi internet bermasalah')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Coba Lagi' })).toBeInTheDocument()
    })

    // Click retry
    vi.mocked(inventoryService.getProducts).mockResolvedValueOnce({
      data: mockProducts,
      meta: { limit: 50 },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Coba Lagi' }))

    await waitFor(() => {
      expect(screen.getByText('Tempered Glass iPhone')).toBeInTheDocument()
    })
  })

  it('shows ConfirmDialog when deleting a product and handles delete success', async () => {
    vi.mocked(inventoryService.getProducts).mockResolvedValueOnce({
      data: mockProducts,
      meta: { limit: 50 },
    })
    vi.mocked(inventoryService.deleteProduct).mockResolvedValueOnce(undefined)

    render(<InventoryPage />)

    await waitFor(() => {
      expect(screen.getByText('Tempered Glass iPhone')).toBeInTheDocument()
    })

    // Click trash icon
    const deleteButtons = screen.getAllByTitle('Delete Product')
    fireEvent.click(deleteButtons[0])

    // Verify ConfirmDialog is visible
    expect(screen.getByText('Hapus Produk')).toBeInTheDocument()
    expect(
      screen.getByText('Apakah Anda yakin ingin menghapus produk "Tempered Glass iPhone"? Tindakan ini tidak dapat dibatalkan.')
    ).toBeInTheDocument()

    // Confirm deletion
    const confirmBtn = screen.getByRole('button', { name: 'Hapus' })
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(inventoryService.deleteProduct).toHaveBeenCalledWith('p-1')
      expect(toast.success).toHaveBeenCalledWith('Produk berhasil dihapus')
      expect(screen.queryByText('Tempered Glass iPhone')).not.toBeInTheDocument()
    })
  })

  it('shows toast error when delete operation fails', async () => {
    vi.mocked(inventoryService.getProducts).mockResolvedValueOnce({
      data: mockProducts,
      meta: { limit: 50 },
    })
    vi.mocked(inventoryService.deleteProduct).mockRejectedValueOnce(new Error('Gagal menghapus karena ada transaksi aktif'))

    render(<InventoryPage />)

    await waitFor(() => {
      expect(screen.getByText('Casing Samsung S23')).toBeInTheDocument()
    })

    const deleteButtons = screen.getAllByTitle('Delete Product')
    fireEvent.click(deleteButtons[1])

    const confirmBtn = screen.getByRole('button', { name: 'Hapus' })
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(inventoryService.deleteProduct).toHaveBeenCalledWith('p-2')
      expect(toast.error).toHaveBeenCalledWith('Gagal menghapus karena ada transaksi aktif')
    })
  })
})
