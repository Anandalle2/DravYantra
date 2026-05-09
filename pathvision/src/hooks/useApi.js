// ============================================================
// useApi — generic fetch hook with loading/error/refetch
// ============================================================
import { useState, useEffect, useCallback, useRef } from 'react';

export function useApi(fetcher, deps = [], options = {}) {
  const { initialData = null, pollMs = 0 } = options;
  const [data,    setData]    = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const pollRef = useRef(null);

  const fetch_ = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line

  useEffect(() => {
    fetch_();
    if (pollMs > 0) {
      pollRef.current = setInterval(fetch_, pollMs);
    }
    return () => { clearInterval(pollRef.current); };
  }, [fetch_]);

  return { data, loading, error, refetch: fetch_, setData };
}
