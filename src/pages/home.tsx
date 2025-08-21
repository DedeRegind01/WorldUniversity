import React from 'react';
import { Link } from 'react-router-dom';
import { useCountries } from '../hooks/useCountries';
import CountryCard from '../components/countrycard';

const Home: React.FC = () => {
  const { countries, loading, error } = useCountries();
  const popularCountries = countries.slice(0, 6);

  if (loading) return <div className="container mx-auto p-4">Loading...</div>;
  if (error) return <div className="container mx-auto p-4">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Welcome to WorldUniversity</h1>
        <p className="text-lg mb-4">
          WorldUniversity is a platform designed to help students get detailed information 
          about countries around the world. Explore our features to search for countries, 
          view their flags, locations, and filter countries based on specific criteria.
        </p>
        <div className="flex space-x-4">
          <Link 
            to="/search" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Search Countries
          </Link>
          <Link 
            to="/filter" 
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Filter Countries
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Popular Countries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCountries.map(country => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;