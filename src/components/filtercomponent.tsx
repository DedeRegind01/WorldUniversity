import React from 'react';
import type { Country } from '../types/country';

interface FilterComponentProps {
  countries: Country[];
  filters: {
    region: string;
    language: string;
    independent: boolean | null;
  };
  onFilterChange: (filters: any) => void;
}

const FilterComponent: React.FC<FilterComponentProps> = ({ 
  countries, 
  filters, 
  onFilterChange 
}) => {
  const regions = Array.from(new Set(countries.map(country => country.region))).sort();
  const allLanguages = countries.flatMap(country => 
    country.languages ? Object.values(country.languages) : []
  );
  const languages = Array.from(new Set(allLanguages)).sort();

  const handleFilterChange = (key: string, value: string | boolean | null) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg mb-6">
      <h2 className="text-xl font-semibold mb-4">Filter Options</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Region</label>
          <select
            value={filters.region}
            onChange={(e) => handleFilterChange('region', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Regions</option>
            {regions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
          <select
            value={filters.language}
            onChange={(e) => handleFilterChange('language', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Languages</option>
            {languages.map(language => (
              <option key={language} value={language}>{language}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Independence Status</label>
          <select
            value={filters.independent === null ? '' : String(filters.independent)}
            onChange={(e) => handleFilterChange('independent', e.target.value === '' ? null : e.target.value === 'true')}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All</option>
            <option value="true">Independent</option>
            <option value="false">Not Independent</option>
          </select>
        </div>
      </div>
      
      <button
        onClick={() => onFilterChange({ region: '', language: '', independent: null })}
        className="mt-4 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterComponent;