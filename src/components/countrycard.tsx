import React from 'react';
import { Link } from 'react-router-dom';
import type { Country } from '../types/country';

interface CountryCardProps {
  country: Country;
}

const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      <Link to={`/country/${country.name.common}`}>
        <img 
          src={country.flags.png} 
          alt={country.flags.alt || `Flag of ${country.name.common}`} 
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">{country.name.common}</h3>
          <p className="text-gray-600">{country.name.official}</p>
          <p className="text-gray-600">Capital: {country.capital?.[0] || 'N/A'}</p>
          <p className="text-gray-600">Population: {country.population.toLocaleString()}</p>
        </div>
      </Link>
    </div>
  );
};

export default CountryCard;