import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useToastStore, toast } from '../toastStore'

describe('toastStore', () => {
  beforeEach(() => {
    // Reset Zustand store state before each test
    useToastStore.setState({ toasts: [] })
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes with empty toasts array', () => {
    const state = useToastStore.getState()
    expect(state.toasts).toEqual([])
  })

  it('adds a toast correctly', () => {
    toast.success('Operasi sukses')
    const toasts = useToastStore.getState().toasts

    expect(toasts.length).toBe(1)
    expect(toasts[0].message).toBe('Operasi sukses')
    expect(toasts[0].type).toBe('success')
  })

  it('removes a toast manually', () => {
    toast.error('Gagal memuat data')
    let toasts = useToastStore.getState().toasts
    expect(toasts.length).toBe(1)
    const toastId = toasts[0].id

    useToastStore.getState().removeToast(toastId)
    toasts = useToastStore.getState().toasts
    expect(toasts.length).toBe(0)
  })

  it('auto-removes toast after duration has elapsed', () => {
    toast.warning('Peringatan stok menipis', 2000)
    let toasts = useToastStore.getState().toasts
    expect(toasts.length).toBe(1)

    // Fast-forward 2 seconds
    vi.advanceTimersByTime(2000)

    toasts = useToastStore.getState().toasts
    expect(toasts.length).toBe(0)
  })

  it('creates warning and info toasts via shortcuts', () => {
    toast.warning('Peringatan')
    toast.info('Info sistem')

    const toasts = useToastStore.getState().toasts
    expect(toasts.length).toBe(2)
    expect(toasts[0].type).toBe('warning')
    expect(toasts[1].type).toBe('info')
  })
})
