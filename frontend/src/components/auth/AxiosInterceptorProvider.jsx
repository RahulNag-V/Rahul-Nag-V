import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/react';
import apiClient from '../../services/api';

export function AxiosInterceptorProvider({ children }) {
  const { getToken } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const requestInterceptor = apiClient.interceptors.request.use(
      async (config) => {
        try {
          const token = await getToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
          console.error("Error fetching Clerk token", error);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    setIsReady(true);

    return () => {
      apiClient.interceptors.request.eject(requestInterceptor);
    };
  }, [getToken]);

  if (!isReady) return null;
  return <>{children}</>;
}
