import { useState, useEffect, useCallback } from 'react';
import { trafficAPI } from '../services/api';

export function useTraffic(initialParams = {}) {
  const [data, setData] = useState({ items: [], total: 0, page: 1, page_size: 50 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchTraffic = useCallback(async () => {
    try {
      setLoading(true);
      const result = await trafficAPI.getTraffic(params);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load traffic records');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const result = await trafficAPI.getTraffic(params);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || err.message || 'Failed to load traffic records');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, [params]);

  const updateParams = (newParams) => {
    setParams(prev => ({ ...prev, ...newParams, page: newParams.page !== undefined ? newParams.page : prev.page }));
  };

  return { data, loading, error, params, updateParams, refetch: fetchTraffic };
}
