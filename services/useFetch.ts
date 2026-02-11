import { useState, useEffect, useCallback, useRef } from 'react';

const useFetch = <T>(
    fetchFunction: () => Promise<T>,
    initialFetch: boolean = true,
    deps: any[] = []
) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const isMounted = useRef(true);
    const lastCallId = useRef(0);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    const fetchData = useCallback(async () => {
        if (!isMounted.current) return;
        
        const callId = ++lastCallId.current;
        
        try {
            setLoading(true);
            setError(null);
            const result = await fetchFunction();
            
            // Only update state if this is the latest call
            if (isMounted.current && callId === lastCallId.current) {
                setData(result);
            }
        } catch (err) {
            if (isMounted.current && callId === lastCallId.current) {
                setError(error);
            }
        } finally {
            if (isMounted.current && callId === lastCallId.current) {
                setLoading(false);
            }
        }
    }, [fetchFunction]);

    useEffect(() => {
        if (initialFetch) {
            fetchData();
        }
    }, [fetchData, initialFetch]);

    useEffect(() => {
        if (deps.length > 0) {
            fetchData();
        }
    }, [...deps, fetchData]);

    return { data, loading, error, refetch: fetchData };
};

export default useFetch;