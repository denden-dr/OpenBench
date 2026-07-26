import { describe, it, expect } from 'vitest'
import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios'
import { parseApiError } from '../api'

describe('parseApiError', () => {
  it('handles standard Error object', () => {
    const error = new Error('Something went wrong')
    const message = parseApiError(error)
    expect(message).toBe('Something went wrong')
  })

  it('handles custom string or unknown types', () => {
    const message = parseApiError('Unknown string error')
    expect(message).toBe('Terjadi kesalahan yang tidak diketahui')
  })

  it('handles AxiosError with RFC 7807 detail', () => {
    const headers = new AxiosHeaders()
    const response: AxiosResponse = {
      data: {
        detail: 'Validasi gagal: format email salah',
        title: 'Bad Request',
        status: 400,
      },
      status: 400,
      statusText: 'Bad Request',
      headers,
      config: { headers },
    }
    const error = new AxiosError(
      'Request failed with status code 400',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      response
    )

    const message = parseApiError(error)
    expect(message).toBe('Validasi gagal: format email salah')
  })

  it('handles AxiosError with fallback title or message', () => {
    const headers = new AxiosHeaders()
    const response: AxiosResponse = {
      data: {
        title: 'Gagal Autentikasi',
        status: 401,
      },
      status: 401,
      statusText: 'Unauthorized',
      headers,
      config: { headers },
    }
    const error = new AxiosError(
      'Request failed with status code 401',
      'ERR_BAD_RESPONSE',
      undefined,
      undefined,
      response
    )

    const message = parseApiError(error)
    expect(message).toBe('Gagal Autentikasi')
  })

  it('handles AxiosError without response body (network/timeout error)', () => {
    const error = new AxiosError(
      'Koneksi terputus',
      'ERR_NETWORK',
      undefined,
      undefined,
      undefined
    )

    const message = parseApiError(error)
    expect(message).toBe('Koneksi terputus')
  })
})
