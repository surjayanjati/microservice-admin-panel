import { useCallback, useEffect, useRef } from "react";


//// Function for the debounce hook -------------------------/




export function useDebounceCallback<Args extends unknown[]>(fn: (...args: Args) => void, delay = 300) {

    const fnRef = useRef(fn);

    const timeRef = useRef<ReturnType<typeof setTimeout> | null>(null)


    useEffect(() => {
        fnRef.current = fn;
    }, [fn])

    /// cleanup---/

    useEffect(() => {
        return () => {
            if (timeRef.current) clearTimeout(timeRef.current)
        }
    }, []);

    // main callbaack --------/

    return useCallback((...args: Args) => {
        if (timeRef.current) clearTimeout(timeRef.current);

        timeRef.current = setTimeout(() => {
            fnRef.current(...args)
        }, delay)
    }, [delay])


}