// HeroSection.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { useNavigate } from 'react-router-dom';




const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-cyan-100 py-12">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="block">Home repairs</span>
              <span className="block text-blue-600">made simple</span>
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              Book trusted professionals for all your home maintenance needs. Fast, reliable, and hassle-free service at your fingertips.
            </p>
            <div className="mt-6 flex space-x-4">
              
              <button
                type="button"
                onClick={() => navigate('/becomeTechnician')}
                className="text-white bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 shadow-lg shadow-teal-500/50 dark:shadow-lg dark:shadow-teal-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
              >
                Become a Technician
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
            <div className="bg-cyan-400 border rounded-xl shadow-[1px_0px_33px_-7px_rgba(0,_0,_0,_0.35)]">
              <div className="p-6">
                <div className="flex items-center">
                  <svg className="text-blue-600 w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold">Why Choose Us?</h3>
                    <p className="text-gray-500">Fast, reliable, and professional home services</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Verified and experienced professionals</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Easy online booking</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Transparent pricing</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Customer satisfaction guaranteed</span>
                  </li>
                </ul>
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => navigate('/services')}
                    className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                  >
                    View Our Services
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
