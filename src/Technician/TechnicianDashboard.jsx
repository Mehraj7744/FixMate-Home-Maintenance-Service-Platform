
import React from 'react';

function TechDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
     

      {/* Hero Section */}
      <section className="bg-blue-200 py-20 text-center">
        <h2 className="text-4xl font-bold">Welcome to FixMate</h2>
        <p className="mt-4 text-lg">Your trusted partner for home services and repairs.</p>
        <a href="#services" className="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Home Repairs</h3>
              <p>Expert technicians for all your home repair needs.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Installation Services</h3>
              <p>Professional installation of appliances and fixtures.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Maintenance Services</h3>
              <p>Regular maintenance to keep your home in top shape.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-200 py-10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="max-w-2xl mx-auto">
            At FixMate, we are dedicated to providing top-notch home services with a focus on quality and customer satisfaction. Our team of skilled technicians is here to help you with all your repair and maintenance needs.
          </p>
        </div>
      </section>
</div>
     
  );
}

export default TechDashboard;
