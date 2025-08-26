import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Swal from 'sweetalert2';

const navItems = [
    { label: 'Dashboard', icon: 'fas fa-home', to: 'admin/dashboard' },
    { label: 'Users', icon: 'fas fa-users', to: 'admin/users', badge: 12 },
    { label: 'Services', icon: 'fas fa-sign-out-alt', to: 'admin/Services' },
    { label: 'ServiceRequest', icon: 'fas fa-sign-out-alt', to: 'admin/pendingServices' },

    { label: 'SupportEnquires', icon: 'fas fa-headset', to: 'admin/support' },
    { label: 'Logout', icon: 'fas fa-sign-out-alt', to: 'admin/logout' },
];

const AdminNavbar = () => {
    const navigate = useNavigate();

    useEffect(() => {


        if (sessionStorage.username && sessionStorage.role === 'ADMIN') {
            console.log("Access granted.");
        } else {
            navigate("/");
        }
    }, [navigate]);

    const handleLogout = (e) => {
        e.preventDefault();
        sessionStorage.clear();

        Swal.fire({
            icon: 'info',
            title: 'Logged Out',
            text: 'You have been logged out successfully.',
           
        });

        navigate('/');
    };


    return (
        <nav className="bg-zinc-300 shadow-md w-full flex items-center px-4 py-2">
            <h1 className="text-xl font-bold text-neutral-900 ">{sessionStorage.role} {sessionStorage.username}</h1>
            <ul className="flex space-x-4 flex-1">
                {navItems.map(({ label, icon, to, badge }) => (
                    <li key={label}>
                        {label === 'Logout' ? (
                            <a
                                href="/"
                                onClick={handleLogout}
                                className="flex items-center px-4 py-2 rounded-lg no-underline hover:bg-gray-100 font-medium text-gray-700"
                            >
                                <i className={`${icon} mr-2`}></i>
                                <span>{label}</span>
                            </a>
                        ) : (
                            <NavLink
                                to={to}
                                className={({ isActive }) =>
                                    `flex items-center no-underline px-4 py-2 rounded-lg hover:bg-gray-100 font-medium ${isActive ? 'text-indigo-600 bg-gray-100' : 'text-gray-700'
                                    }`
                                }
                            >
                                <i className={`${icon} mr-2`}></i>
                                <span>{label}</span>
                                {badge && (
                                    <span className="ml-2 bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                                        {badge}
                                    </span>
                                )}
                            </NavLink>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default AdminNavbar;
