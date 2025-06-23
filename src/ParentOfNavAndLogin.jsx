import React, { useState } from 'react';
import Navbar from './Navbar'; // Adjust the import path as necessary
import Login from './Components/Login'; // Adjust the import path as necessary

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleLoginClick = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div>
            <Navbar onLoginClick={handleLoginClick} />
            <Login isModalOpen={isModalOpen} onClose={handleCloseModal} />
        </div>
    );
}

export default App;
