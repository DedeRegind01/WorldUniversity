import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">About WorldUniversity</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            WorldUniversity is dedicated to providing comprehensive and accurate information 
            about countries worldwide to support academic research and global education.
          </p>
          <p className="text-gray-700">
            Our platform empowers students, educators, and researchers with tools to explore, 
            compare, and analyze countries based on various criteria.
          </p>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-gray-700">
            To become the leading educational platform for global studies, connecting people 
            with knowledge about our diverse world and fostering cross-cultural understanding.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold mb-4">Development Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Bu Risma</h3>
              <p className="text-gray-600">Chief Technology Officer</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Front-End Development Team</h3>
              <p className="text-gray-600">Dedicated developers creating innovative solutions</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;