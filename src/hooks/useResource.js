import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export function useResource(key) {
  const { resourceStates, ensureLoaded, retryResource } = useApp();
  const state = resourceStates?.[key] || { status: 'success', error: null };

  useEffect(() => {
    const cleanup = ensureLoaded(key);
    return cleanup;
  }, [key, ensureLoaded]);

  return {
    status: state.status,
    error: state.error,
    isLoading: state.status === 'idle' || state.status === 'loading',
    isError: state.status === 'error',
    isSuccess: state.status === 'success',
    retry: () => retryResource(key),
  };
}
