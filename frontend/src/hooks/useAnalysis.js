import { useState, useEffect, useCallback } from 'react';
import { analysisAPI } from '../services/api';

export function useAnalysisHistory() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);
      const result = await analysisAPI.getHistory();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load analysis history');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const result = await analysisAPI.getHistory();
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || err.message || 'Failed to load analysis history');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, []);

  return { data, loading, error, refetch: fetchHistory };
}
