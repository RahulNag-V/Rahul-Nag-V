import { useState, useEffect, useCallback } from 'react';
import { alertsAPI } from '../services/api';

export function useAlerts(initialParams = {}) {
  const [data, setData] = useState({ items: [], total: 0, page: 1, page_size: 50 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchAlerts = useCallback(async () => {
    try {
      setLoading(true);
      const result = await alertsAPI.getAlerts(params);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load alerts');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const result = await alertsAPI.getAlerts(params);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.response?.data?.detail || err.message || 'Failed to load alerts');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, [params]);

  const updateParams = (newParams) => {
    setParams(prev => ({ ...prev, ...newParams, page: newParams.page || 1 }));
  };

  return { data, loading, error, params, updateParams, refetch: fetchAlerts };
}
