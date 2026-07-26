import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useAsync } from '../useAsync'
import { AxiosError, AxiosHeaders } from 'axios'

describe('useAsync', () => {
  it('manages successful async execution state', async () => {
    const mockFn = vi.fn().mockResolvedValue('success data')
    const onSuccess = vi.fn()
    const onError = vi.fn()

    const { result } = renderHook(() =>
      useAsync(mockFn, { onSuccess, onError })
    )

    // Initial state
    expect(result.current.data).toBeNull()
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()

    // Execute
    let executePromise: Promise<string>
    act(() => {
      executePromise = result.current.execute()
    })

    // Loading state during execution
    expect(result.current.loading).toBe(true)

    await act(async () => {
      const data = await executePromise
      expect(data).toBe('success data')
    })

    // Resolved state
    expect(result.current.data).toBe('success data')
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
    expect(onSuccess).toHaveBeenCalledWith('success data')
    expect(onError).not.toHaveBeenCalled()
  })

  it('manages failed async execution state and integrates parseApiError', async () => {
    // Mock an Axios 400 bad request error
    const headers = new AxiosHeaders()
    const response = {
      data: { detail: 'Request parameter invalid' },
      status: 400,
      statusText: 'Bad Request',
      headers,
      config: { headers },
    }
    const axiosError = new AxiosError(
      'Bad Request',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      response as any
    )

    const mockFn = vi.fn().mockRejectedValue(axiosError)
    const onSuccess = vi.fn()
    const onError = vi.fn()

    const { result } = renderHook(() =>
      useAsync(mockFn, { onSuccess, onError })
    )

    let executePromise: Promise<any>
    act(() => {
      executePromise = result.current.execute()
    })

    expect(result.current.loading).toBe(true)

    await act(async () => {
      try {
        await executePromise
      } catch (e) {
        // Expected throw
      }
    })

    // Rejected state
    expect(result.current.data).toBeNull()
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe('Request parameter invalid')
    expect(onSuccess).not.toHaveBeenCalled()
    expect(onError).toHaveBeenCalledWith('Request parameter invalid')
  })
})
