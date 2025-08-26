// TechnicianNavbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function TechnicianNavbar() {
    const navigate = useNavigate();

    // Retrieve technician's name and role from sessionStorage
    const technicianRole = sessionStorage.getItem('role') || 'Role';
    const technicianName = sessionStorage.getItem('username') || 'Technician';


    const handleLogout = () => {
    sessionStorage.clear();
    Swal.fire({
        icon: 'info',
        title: 'Logged Out',
        text: 'You have been logged out successfully.',
        timer: 2000,
        showConfirmButton: false
    }).then(() => {
        navigate('/');
    });
};


    return (

<nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg p-4">
  <div className="container mx-auto flex justify-between items-center">
    <h1 className="text-white text-2xl font-semibold tracking-wide">
      🔧 Technician Dashboard
    </h1>
    <div className="flex items-center space-x-4">
      <span className="bg-white text-blue-600 px-3 py-1 rounded-full shadow text-sm font-medium">
        {technicianRole} - {technicianName}
      </span>
      <Link to="/technician/home" className="text-white hover:text-gray-200 no-underline transition duration-300">
        Home
      </Link>
      <Link to="/technician/servicesRequests" className="text-white hover:text-gray-200 no-underline transition duration-300">
        My Requests
      </Link>
      <Link to="/technician/profile" className="text-white hover:text-gray-200 no-underline transition duration-300">
        Profile
      </Link>
      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-full transition duration-300 shadow-md"
      >
        Logout
      </button>
    </div>
  </div>
</nav>



    );
}

export default TechnicianNavbar;
