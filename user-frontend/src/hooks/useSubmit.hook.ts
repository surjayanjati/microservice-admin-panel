import { useCallback, useState } from 'react'

export default function useSubmitHook<TData = unknown>() {
    const [data, setData] = useState<TData | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const submit = useCallback(
        async <TArgs extends unknown[], TResult extends TData = TData>(
            fn: (...args: TArgs) => Promise<TResult>,
            ...args: TArgs
        ): Promise<TResult | null> => {
            setLoading(true)
            setError(null)

            try {
                const result = await fn(...args)
                setData(result)
                return result
            } catch (err) {
                const message = err instanceof Error ? err.message : 'Something went wrong'
                setError(message)
                return null
            } finally {
                setLoading(false)
            }
        },
        [],
    )

    return {
        data,
        setData,
        loading,
        error,
        setError,
        submit,
    }
}