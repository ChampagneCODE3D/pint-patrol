import { useCallback, useState } from 'react';

export function useApiData(request) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const execute = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await request();
      setData(result);
      return result;
    } catch (requestError) {
      const message =
        requestError?.response?.status
          ? `The brewery service returned status ${requestError.response.status}.`
          : 'Could not reach Open Brewery DB. Check your connection.';
      setError(message);
      throw requestError;
    } finally {
      setLoading(false);
    }
  }, [request]);

  return { data, loading, error, execute, setData };
}
