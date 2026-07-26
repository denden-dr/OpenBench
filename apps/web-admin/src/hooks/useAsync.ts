import { useState, useCallback } from 'react'
import { parseApiError } from '@/lib/api'

interface UseAsyncOptions<T> {
  onSuccess?: (data: T) => void
  onError?: (error: string) => void
}

export function useAsync<T, Args extends any[]>(
  asyncFn: (...args: Args) => Promise<T>,
  options?: UseAsyncOptions<T>
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const execute = useCallback(
    async (...args: Args): Promise<T> => {
      setLoading(true)
      setError(null)
      try {
        const result = await asyncFn(...args)
        setData(result)
        options?.onSuccess?.(result)
        return result
      } catch (err: unknown) {
        const message = parseApiError(err)
        setError(message)
        options?.onError?.(message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [asyncFn, options]
  )

  return {
    data,
    loading,
    error,
    execute,
    setData,
    setError,
  }
}
