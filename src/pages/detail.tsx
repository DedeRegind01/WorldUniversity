import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Country } from '../types/country';
import { getCountryByName } from '../services/api';

const CountryDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCountry = async () => {
      if (!name) return;
      
      try {
        setLoading(true);
        const data = await getCountryByName(name);
        setCountry(data[0]);
        setError(null);
      } catch (err) {
        setError('Failed to fetch country details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [name]);

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (error) return <div className="container mx-auto p-4">Error: {error}</div>;
  if (!country) return <div className="container mx-auto p-4">Country not found</div>;

  return (
    <div className="container mx-auto p-4">
      <Link to="/search" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Back to Search
      </Link>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <img 
              src={country.flags.png} 
              alt={country.flags.alt || `Flag of ${country.name.common}`} 
              className="w-full h-auto rounded-lg"
            />
          </div>
          
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold mb-4">{country.name.common}</h1>
            <p className="text-gray-600 mb-2">{country.name.official}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Details</h2>
                <p><span className="font-medium">Capital:</span> {country.capital?.[0] || 'N/A'}</p>
                <p><span className="font-medium">Population:</span> {country.population.toLocaleString()}</p>
                <p><span className="font-medium">Area:</span> {country.area.toLocaleString()} km²</p>
                <p><span className="font-medium">Region:</span> {country.region}</p>
                <p><span className="font-medium">Subregion:</span> {country.subregion}</p>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-2">Additional Info</h2>
                <p><span className="font-medium">Currency:</span> {
                  country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'
                }</p>
                <p><span className="font-medium">Languages:</span> {
                  country.languages ? Object.values(country.languages).join(', ') : 'N/A'
                }</p>
                <p><span className="font-medium">Independent:</span> {country.independent ? 'Yes' : 'No'}</p>
                <p><span className="font-medium">UN Member:</span> {country.unMember ? 'Yes' : 'No'}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">Maps</h2>
              <div className="flex space-x-4">
                <a 
                  href={country.maps.googleMaps} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View on Google Maps
                </a>
                <a 
                  href={country.maps.openStreetMaps} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  View on OpenStreetMap
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;