import { useState, useEffect } from 'react';
import { RestaurantUser, FetchRestaurantsState } from '../types';

/**
 * Custom hook named useFetchRestaurants()
 * Contains a useEffect that calls fetch() on https://jsonplaceholder.typicode.com/users
 * Returns an object with EXACTLY three keys: { data, loading, error }
 */
export function useFetchRestaurants(simulateError = false): FetchRestaurantsState {
  const [data, setData] = useState<RestaurantUser[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchRestaurants = async () => {
      setLoading(true);
      setError(null);
      try {
        if (simulateError) {
          throw new Error('Failed to fetch restaurant listings from server.');
        }

        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: RestaurantUser[] = await response.json();
        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          const userFriendlyError =
            err instanceof Error
              ? err.message
              : 'Unable to load restaurants. Please check your network connection and try again.';
          setError(userFriendlyError);
          setLoading(false);
        }
      }
    };

    fetchRestaurants();

    return () => {
      isMounted = false;
    };
  }, [simulateError]);

  // Returns an object with EXACTLY three keys: data, loading, error
  return { data, loading, error };
}
