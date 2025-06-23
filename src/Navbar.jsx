import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

const Navbar = ({ onLoginClick }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/about", label: "About" },
        { to: "/contact", label: "Contact" },
        { to: "/services", label: "Services" },
        { to: "/contactus", label: "ContactUs" },
        { to: "/technicians", label: "Technicians" },
        { to: "/help", label: "Help" },
    ];

    const renderNavLink = (to, label, isMobile = false) => (
        <NavLink
            to={to}
            className={({ isActive }) => 
                `block ${isMobile ? 'pl-3 pr-4 py-2' : 'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium'} ${
                    isActive 
                        ? (isMobile ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-indigo-500 text-gray-900') 
                        : (isMobile ? 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700')
                }`
            }
        >
            {label}
        </NavLink>
    );

    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-xl font-bold text-indigo-600 no-underline">
                            <i className="fas fa-tools text-blue-600 mr-2"></i>
                            FixMate
                        </Link>
                    </div>
                    <div className="hidden md:flex md:space-x-8">
                        {navLinks.map(link => renderNavLink(link.to, link.label))}
                    </div>
                    <div className="hidden md:flex items-center space-x-2">
                        <button
                            onClick={onLoginClick}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Login
                        </button>
                        <Link to="/register" className="border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50">
                            Register
                        </Link>
                    </div>
                    <div className="-mr-2 flex items-center md:hidden">
                        <button
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            aria-controls="mobile-menu"
                            aria-expanded={mobileMenuOpen}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            {mobileMenuOpen && (
                <div className="md:hidden" id="mobile-menu">
                    <div className="pt-2 pb-3 space-y-1">
                        {navLinks.map(link => renderNavLink(link.to, link.label, true))}
                        <button onClick={onLoginClick} className="block w-full text-left bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-2">
                            Login
                        </button>
                        <Link to="/register" className="block w-full text-left border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 mt-1">
                            Register
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
