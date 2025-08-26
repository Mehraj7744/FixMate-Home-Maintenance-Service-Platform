import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';

import Login from './Components/LoginModel';
import Sidebar from './AdminNavbar';
import TechnicianNavbar from './Technician/TechnicianNavbar';

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const location = useLocation();

    const handleLoginClick = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const isAdminRoute = location.pathname.startsWith('/admin');
    const isTechnicianRoute = location.pathname.startsWith('/technician');

    return (
        <div>
            {isAdminRoute ? (
                <Sidebar />
            ) : isTechnicianRoute ? (
                <TechnicianNavbar /> // Render Technician Navbar for technician routes
            ) : (
                <>
                    <Navbar onLoginClick={handleLoginClick} />
                    <Login isModalOpen={isModalOpen} onClose={handleCloseModal} />
                </>
            )}
        </div>
    );
}

export default App;
