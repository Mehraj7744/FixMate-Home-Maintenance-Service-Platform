// HeroSection.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

const HeroSection = () => {
  return (
    <div className="bg-gray-50 py-12">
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
              <button type="button" className="btn btn-primary btn-lg mr-3 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">
                Book a Service
              </button>
              <button
                type="button"
                className="btn btn-outline-primary btn-lg border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Become a Technician
              </button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
            <div className="bg-white rounded-xl shadow-lg">
              <div className="p-6">
                <div className="flex items-center">
                  <svg className="text-blue-600 w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold">Quick Booking</h3>
                    <p className="text-gray-500">Schedule a service in just a few clicks</p>
                  </div>
                </div>
                <form id="bookingForm" className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700">Service Type</label>
                    <select
                      id="service"
                      name="service"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">Select a service</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrical">Electrical</option>
                      <option value="carpentry">Carpentry</option>
                      <option value="cleaning">Cleaning</option>
                      <option value="appliance">Appliance Repair</option>
                    </select>
                    <small id="service-error" className="text-red-500 hidden">Please select a service type</small>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                    <small id="date-error" className="text-red-500 hidden">Please select a valid date</small>
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
                    <select
                      id="time"
                      name="time"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">Select a time slot</option>
                      <option value="morning">Morning (8AM - 12PM)</option>
                      <option value="afternoon">Afternoon (12PM - 4PM)</option>
                      <option value="evening">Evening (4PM - 8PM)</option>
                    </select>
                    <small id="time-error" className="text-red-500 hidden">Please select a time slot</small>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
                  >
                    Request for Service
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
