'use client';

import { useRef, useEffect } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';
import { hydrateAuthAndProfile, setCredentials, logout } from './slices/authSlice';
import { API_BASE, refreshAccessToken } from '../api';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    const store = storeRef.current;
    if (!store) return;

    store.dispatch(hydrateAuthAndProfile());

    // Cross-tab auth synchronization (prevents concurrent tab refresh races & syncs logout)
    let authChannel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        authChannel = new BroadcastChannel('af_auth_sync');
        authChannel.onmessage = (event) => {
          if (event.data?.type === 'TOKEN_REFRESHED' && event.data.token && event.data.user) {
            store.dispatch(setCredentials({ user: event.data.user, token: event.data.token }));
          } else if (event.data?.type === 'LOGOUT') {
            store.dispatch(logout());
          }
        };
      } catch {}
    }

    // Intercept 401 responses from backend API calls and silently rotate access token
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      const isApiCall = url.startsWith(API_BASE);
      const isAuthLifecycleEndpoint =
        url.includes('/api/auth/login') ||
        url.includes('/api/auth/register') ||
        url.includes('/api/auth/refresh') ||
        url.includes('/api/auth/logout');

      const response = await originalFetch(input, init);

      if (isApiCall && !isAuthLifecycleEndpoint && response.status === 401) {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          store.dispatch(setCredentials({ user: refreshed.user, token: refreshed.token }));

          const retryHeaders = new Headers(init?.headers || (input instanceof Request ? input.headers : undefined));
          retryHeaders.set('Authorization', `Bearer ${refreshed.token}`);
          return originalFetch(input, { ...init, headers: retryHeaders });
        } else {
          store.dispatch(logout());
        }
      }

      return response;
    };

    return () => {
      window.fetch = originalFetch;
      authChannel?.close();
    };
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
