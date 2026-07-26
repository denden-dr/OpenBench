import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WarrantyPage from '../WarrantyPage'
import { warrantyService } from '@/services/warrantyService'
import { toast } from '@/stores/toastStore'
import { AxiosError } from 'axios'
import type { Warranty, WarrantyClaim } from '@/types/warranty'

vi.mock('@/services/warrantyService', () => ({
  warrantyService: {
    getClaims: vi.fn(),
    getWarrantyByTicketNumber: vi.fn(),
    updateWarrantyStatus: vi.fn(),
    createClaim: vi.fn(),
    evaluateClaim: vi.fn(),
    updateClaim: vi.fn(),
  },
}))

vi.mock('@/stores/toastStore', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    warning: vi.fn(),
  },
}))

describe('WarrantyPage', () => {
  const mockClaims: WarrantyClaim[] = [
    {
      claim_id: 'c-1',
      claim_number: 'CLM-001',
      warranty_id: 'w-1',
      warranty_ticket_ref_id: 'TKT-001',
      evaluation_status: 'PENDING',
      issue_description: 'Speaker Mati',
      notes: '',
      evaluation_notes: '',
      created_at: '2026-07-22T10:00:00Z',
      updated_at: '2026-07-22T10:00:00Z',
    },
  ]

  const mockWarranty: Warranty = {
    id: 'w-1',
    ticket_id: 't-1',
    start_date: '2026-07-22T10:00:00Z',
    end_date: '2026-08-22T10:00:00Z',
    status: 'ACTIVE',
    notes: '',
  }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(warrantyService.getClaims).mockResolvedValue({ data: mockClaims, meta: { limit: 50 } })
  })

  it('renders claims list correctly from service', async () => {
    const user = userEvent.setup()
    render(<WarrantyPage />)

    // Switch to Claims Queue tab
    const queueTab = screen.getByRole('tab', { name: 'Claims Queue' })
    await user.click(queueTab)

    await waitFor(() => {
      expect(screen.getByText('CLM-001')).toBeInTheDocument()
      expect(screen.getByText('TKT-001')).toBeInTheDocument()
      expect(screen.getByText('Speaker Mati')).toBeInTheDocument()
    })
  })

  it('displays search error when warranty by ticket number is not found', async () => {
    const error = new AxiosError('Not Found')
    error.response = {
      data: { detail: 'Nomor tiket tidak valid atau tidak memiliki garansi aktif' },
      status: 404,
      statusText: 'Not Found',
      headers: {},
      config: {} as any,
    }
    vi.mocked(warrantyService.getWarrantyByTicketNumber).mockRejectedValueOnce(error)

    const user = userEvent.setup()
    render(<WarrantyPage />)

    const searchInput = screen.getByPlaceholderText('e.g. TKT-20260707-1234')
    await user.type(searchInput, 'TKT-INVALID')

    const searchBtn = screen.getByRole('button', { name: 'Verify Warranty' })
    await user.click(searchBtn)

    await waitFor(() => {
      expect(warrantyService.getWarrantyByTicketNumber).toHaveBeenCalledWith('TKT-INVALID')
      expect(
        screen.getByText('Nomor tiket tidak valid atau tidak memiliki garansi aktif')
      ).toBeInTheDocument()
    })
  })

  it('shows warning toast when evaluating claim to REJECTED/VOID without notes', async () => {
    const user = userEvent.setup()
    render(<WarrantyPage />)

    // Switch to Claims Queue
    const queueTab = screen.getByRole('tab', { name: 'Claims Queue' })
    await user.click(queueTab)

    await waitFor(() => {
      expect(screen.getByText('CLM-001')).toBeInTheDocument()
    })

    // Click Evaluate button
    const evalButtons = screen.getAllByRole('button', { name: 'Evaluate' })
    await user.click(evalButtons[0])

    // Wait for Dialog
    expect(screen.getByText('Evaluate Warranty Claim')).toBeInTheDocument()

    // Change status to REJECTED
    const statusSelect = screen.getByRole('combobox')
    await user.selectOptions(statusSelect, 'REJECTED')

    // Click submit without entering notes
    const submitBtn = screen.getByRole('button', { name: 'Submit Decision' })
    await user.click(submitBtn)

    expect(toast.warning).toHaveBeenCalledWith('Catatan wajib diisi saat menolak atau membatalkan klaim')
    expect(warrantyService.evaluateClaim).not.toHaveBeenCalled()
  })

  it('shows error toast when voiding warranty request fails from API', async () => {
    vi.mocked(warrantyService.getWarrantyByTicketNumber).mockResolvedValueOnce(mockWarranty)
    vi.mocked(warrantyService.updateWarrantyStatus).mockRejectedValueOnce(
      new Error('Sistem garansi sedang maintenance')
    )

    const user = userEvent.setup()
    render(<WarrantyPage />)

    // Search active warranty first
    const searchInput = screen.getByPlaceholderText('e.g. TKT-20260707-1234')
    await user.type(searchInput, 'TKT-001')
    
    const searchBtn = screen.getByRole('button', { name: 'Verify Warranty' })
    await user.click(searchBtn)

    await waitFor(() => {
      expect(screen.getByText('ACTIVE')).toBeInTheDocument()
    })

    // Click Void Contract button
    const voidBtn = screen.getByRole('button', { name: 'Void Warranty' })
    await user.click(voidBtn)

    // Fill notes and submit
    const notesInput = screen.getByPlaceholderText('e.g. Broken warranty seal, water damage detected.')
    await user.type(notesInput, 'Disalahgunakan oleh customer')

    const submitVoidBtn = screen.getByRole('button', { name: 'Invalidate (Void)' })
    await user.click(submitVoidBtn)

    await waitFor(() => {
      expect(warrantyService.updateWarrantyStatus).toHaveBeenCalledWith('w-1', {
        status: 'VOID',
        notes: 'Disalahgunakan oleh customer',
      })
      expect(toast.error).toHaveBeenCalledWith('Sistem garansi sedang maintenance')
    })
  })
})
