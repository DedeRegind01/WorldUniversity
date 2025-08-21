import React, { useState, useMemo } from 'react';
import { useCountries } from '../hooks/useCountries';
import CountryCard from '../components/countrycard';
import FilterComponent from '../components/filtercomponent';

const CountryFilter: React.FC = () => {
  const { countries, loading, error } = useCountries();
  const [filters, setFilters] = useState({
    region: '',
    language: '',
    independent: null as boolean | null,
  });

  const filteredCountries = useMemo(() => {
    return countries.filter(country => {
      if (filters.region && country.region !== filters.region) return false;
      if (filters.language && !Object.values(country.languages).includes(filters.language)) return false;
      if (filters.independent !== null && country.independent !== filters.independent) return false;
      return true;
    });
  }, [countries, filters]);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (error) return <div className="container mx-auto p-4">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Filter Countries</h1>
      
      <FilterComponent 
        countries={countries}
        filters={filters}
        onFilterChange={handleFilterChange}
      />
      
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-4">
          Results: {filteredCountries.length} countries found
        </h2>
        
        {filteredCountries.length === 0 ? (
          <p className="text-center text-gray-500">No countries match your filters.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCountries.map(country => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CountryFilter;