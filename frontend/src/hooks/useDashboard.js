import { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';

export function useDashboard(session_id = null) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const params = session_id ? { analysis_session_id: session_id } : {};
        const result = await dashboardAPI.getStats(params);
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.detail || err.message || 'Failed to load dashboard data');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();
    
    return () => {
      isMounted = false;
    };
  }, [session_id]);

  return { data, loading, error };
}
