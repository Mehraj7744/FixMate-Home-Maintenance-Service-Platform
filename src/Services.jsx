import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from './Components/LoginModel';
import Swal from 'sweetalert2';

const Services = () => {
  const [servicesData, setServicesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State to track login status
  const [showLoginAlert, setShowLoginAlert] = useState(false); // State for login alert/modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:8080/services/getAllServices');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setServicesData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleBooking = (service) => {
    let user= sessionStorage.getItem("username");

    if (user === '' || user === null) {
      // Prompt for login (show login modal)
      // navigate(`/booking/${service.id}?username=${encodeURIComponent(user)}`);

      console.log(user)
Swal.fire('Login Required', 'Please log in to book service.', 'warning');
      setIsModalOpen(true);
    } else {
      // Redirect to booking page with service ID and username
      navigate(`/booking/${service.id}?username=${encodeURIComponent(user)}`);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };


  if (showLoginAlert) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full text-center">
          <h2 className="text-xl font-bold mb-4 text-indigo-700">Login Required</h2>
          <p className="mb-6 text-gray-600">Please log in to book a service.</p>
          <button
            className="w-full mb-3 py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            onClick={() => navigate('/login')}
          >
            Go to Login
          </button>
          <button
            className="w-full py-2 px-4 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            onClick={() => setShowLoginAlert(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }







  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-blue-100">
        <div className="flex flex-col items-center">
          <svg className="animate-spin h-12 w-12 text-indigo-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
          <span className="text-indigo-700 text-lg font-semibold">Loading services...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-red-100">
        <div className="flex flex-col items-center">
          <svg className="h-12 w-12 text-red-600 mb-4" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path fill="currentColor" className="opacity-75" d="M12 8v4m0 4h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-red-700 text-lg font-semibold">Oops! Something went wrong at our backend.</span>
          <span className="text-red-500 mt-2">{error}</span>
          <button
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  // Optional: handle search button click (currently just filters as you type)
  const handleSearch = () => {
    // No-op, since filtering is live as you type
  };

  // Extract unique categories from servicesData
  const categories = Array.from(
    new Set(servicesData.map(service => service.category).filter(Boolean))
  );

  // Filter services based on search term and selected category
  const filteredServices = servicesData.filter(service =>
    (service.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (!selectedCategory || service.category === selectedCategory)
  );

  return (
    <div className="bg-cyan-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center ">
          <div className="flex gap-6 pl-10 ml-10 mr-10 pr-10 justify-between">
            <p className=" text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl drop-shadow-lg">
              What we can help with
            </p>
            <div className=" ">
              <input
                type="text"
                placeholder="Search services..."
                className="border border-gray-300 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />

            </div>
          </div>


          {/* Category Bar */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              className={`px-4 py-2 rounded-full border shadow-sm ${selectedCategory === ''
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-indigo-600 border-indigo-600'
                } transition`}
              onClick={() => setSelectedCategory('')}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full border shadow-sm ${selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-indigo-600 border-indigo-600'
                  } transition`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {/* Search bar */}

        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, index) => (
              service.active ? (
                <div
                  key={index}
                  className="service-card group transition duration-300 ease-in-out rounded-2xl overflow-hidden shadow-xl bg-white hover:shadow-2xl hover:-translate-y-2 border border-indigo-100 relative"
                  style={{
                    background: "linear-gradient(135deg,rgb(255, 255, 255) 0%,rgb(255, 255, 255) 100%)"
                  }}
                >
                  <div className="p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-indigo-100 rounded-xl p-4 shadow-md group-hover:bg-indigo-200 transition">
                        <i className={`${service.icon} text-indigo-600 text-3xl`}></i>
                      </div>
                      <div className="ml-5">
                        <h3 className="text-xl leading-6 font-bold text-gray-900 group-hover:text-indigo-700 transition">{service.name || 'Untitled Service'}</h3>
                        <p className="mt-1 text-sm text-indigo-500 font-medium">{service.category || 'Uncategorized'}</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <p className="text-base text-gray-600 min-h-[48px]">{service.description}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-block bg-indigo-50 text-indigo-700 px-3 py-2 rounded-full text-md font-semibold shadow">
                        ₹ {service.basePrice || 'N/A'} / hour
                      </span>
                      <span className="inline-flex items-center text-xs text-gray-400">
                        <svg className="h-4 w-4 mr-1 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        Fast booking
                      </span>
                    </div>
                    <div className="mt-6">
                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold py-2 px-4 rounded-xl shadow hover:from-indigo-600 hover:to-blue-600 transition"
                        // Replace with your booking logic
                        onClick={() => handleBooking(service)}
                      >
                        <span>Book this service</span>
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 m-3">
                    <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-semibold shadow">Available</span>
                  </div>
                </div>
              ) : (
                <div key={index} className="service-card transition duration-300 ease-in-out rounded-2xl overflow-hidden shadow bg-gray-100 border border-gray-200 flex flex-col items-center justify-center min-h-[220px]">
                  <div className="p-6 text-center">
                    <h3 className="text-lg leading-6 font-bold text-gray-500">Coming Soon</h3>
                    <p className="mt-1 text-sm text-gray-400">{service.name || 'Untitled Service'}</p>
                  </div>
                </div>
              )
            ))}

            <Login isModalOpen={isModalOpen} onClose={handleCloseModal} setIsLoggedIn={setIsLoggedIn} />


          </div>
        </div>
      </div>
      <p className="mt-8 max-w-2xl text-xl text-gray-700 lg:mx-auto text-center font-medium drop-shadow">
        Professional services for all your home maintenance needs.
      </p>


    </div>
  );
};


export default Services;
