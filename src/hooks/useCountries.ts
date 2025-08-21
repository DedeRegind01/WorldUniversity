import { useState, useEffect } from 'react';
import type { Country } from '../types/country';
import { getAllCountries } from '../services/api';

let countriesCache: Country[] | null = null;

export const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCountries = async () => {
      if (countriesCache) {
        setCountries(countriesCache);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getAllCountries();
        countriesCache = data; 
        setCountries(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch countries');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
};