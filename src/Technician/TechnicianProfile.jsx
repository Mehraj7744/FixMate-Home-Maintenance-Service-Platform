import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaTools, FaCertificate, FaRupeeSign, FaClock, FaIdCard } from 'react-icons/fa';

function TechnicianProfile() {
  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

 const email = sessionStorage.getItem("username");
// Replace with dynamic email if needed

  useEffect(() => {
    const fetchTechnicianProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/technicians/profile?email=${email}`);
        setTechnician(response.data);
      } catch (err) {
        setError('Failed to fetch technician profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchTechnicianProfile();
  }, [email]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-xl font-medium text-gray-700">Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-xl font-medium text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
          <div className="md:flex">
            <div className="md:w-1/3 bg-blue-600 flex items-center justify-center p-6">
              <div className="rounded-full bg-white p-4">
                <FaUser className="text-blue-600 text-6xl" />
              </div>
            </div>
            <div className="p-8 md:w-2/3">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {technician.firstName} {technician.lastName}
              </h1>
              <div className="flex items-center text-blue-600 mb-4">
                <FaTools className="mr-2" />
                <span className="text-lg font-medium">{technician.serviceType} Professional</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center text-gray-700">
                  <FaEnvelope className="mr-3 text-gray-500" />
                  <span>{technician.email}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FaPhone className="mr-3 text-gray-500" />
                  <span>{technician.phoneNumber}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FaMapMarkerAlt className="mr-3 text-gray-500" />
                  <span>{technician.city}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FaClock className="mr-3 text-gray-500" />
                  <span>{technician.yearsofExperience} years experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Information Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Professional Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-start mb-4">
                  <div className="bg-blue-100 p-2 rounded-full mr-4">
                    <FaCertificate className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-1">Certification</h3>
                    <p className="text-gray-600">{technician.certificationNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-4">
                    <FaRupeeSign className="text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-1">Hourly Rate</h3>
                    <p className="text-gray-600">₹{technician.hourlyRate}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-start mb-4">
                  <div className="bg-purple-100 p-2 rounded-full mr-4">
                    <FaIdCard className="text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-1">Aadhaar Verification</h3>
                    <p className="text-gray-600">Verified - {technician.adhaarNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4">
                    <FaUser className="text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-1">Account Status</h3>
                    <p className="text-gray-600">{technician.role} (Active)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service & Availability Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Service Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-700 mb-3">Service Type</h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-blue-800 font-medium">{technician.serviceType}</p>
                  <p className="text-gray-600 mt-2">Skilled professional with {technician.yearsofExperience} years of experience</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-700 mb-3">Certification Details</h3>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Certified {technician.serviceType} Technician</p>
                  <p className="text-gray-600 mt-2">Certification ID: {technician.certificationNumber}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-6 py-4 border-t">
            <p className="text-sm text-gray-500">
              Member since {new Date(technician.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TechnicianProfile;
