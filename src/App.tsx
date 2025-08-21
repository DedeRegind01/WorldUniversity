import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Home from './pages/home';
import CountrySearch from './pages/search';
import CountryDetail from './pages/detail';
import CountryFilter from './pages/filter';
import About from './pages/about';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<CountrySearch />} />
            <Route path="/country/:name" element={<CountryDetail />} />
            <Route path="/filter" element={<CountryFilter />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;