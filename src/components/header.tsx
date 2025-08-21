import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">WorldUniversity</Link>
          <nav className="flex space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/search" className="hover:underline">Search</Link>
            <Link to="/filter" className="hover:underline">Filter</Link>
            <Link to="/about" className="hover:underline">About</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;