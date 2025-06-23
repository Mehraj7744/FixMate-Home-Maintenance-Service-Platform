// Services.js
import React from 'react';

const servicesData = [
  {
    title: "Plumbing",
    description: "Leaky faucets, clogged drains, toilet repairs, pipe installations, and more.",
    icon: "fas fa-faucet",
  },
  {
    title: "Electrical",
    description: "Lighting installations, outlet repairs, circuit breaker issues, and electrical safety inspections.",
    icon: "fas fa-bolt",
  },
  {
    title: "Carpentry",
    description: "Furniture assembly, shelving installation, door adjustments, and custom woodwork.",
    icon: "fas fa-hammer",
  },
];

const Services = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            What we can help with
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Professional services for all your home maintenance needs.
          </p>
        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <div key={index} className="service-card transition duration-300 ease-in-out rounded-lg overflow-hidden shadow-md bg-white">
                <div className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
                      <i className={`${service.icon} text-indigo-600 text-xl`}></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">{service.title}</h3>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-base text-gray-500">{service.description}</p>
                  </div>
                  <div className="mt-6">
                    <a href="#" className="text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                      View {service.title.toLowerCase()} technicians <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
