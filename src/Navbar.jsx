import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/help', label: 'Help' },
  { to: '/contactus', label: 'Contact Us' },
];

const Navbar = ({ onLoginClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username');

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('username');
    Swal.fire({
      icon: 'info',
      title: 'Logged out',
      text: 'You have been logged out successfully.',
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      navigate('/');
      window.location.reload();
    });

  };

  const renderNavLink = useCallback((to, label, isMobile = false) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        `no-underline px-3 py-2 rounded-md text-sm font-medium transition ${isActive
          ? 'text-blue-400'
          : 'text-gray-200 hover:text-white'
        } ${isMobile ? 'block text-left w-full' : ''}`
      }
    >
      {label}
    </NavLink>
  ), []);

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-400 flex items-center gap-2 no-underline">
            <i className="fas fa-tools"></i> FixMate
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map(link => renderNavLink(link.to, link.label))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {username ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 transition"
                >
                  {username} <i className="fas fa-chevron-down text-sm"></i>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 text-gray-800 text-sm">
                    <Link
                      to="/mybookings"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100 no-underline"
                    >
                      My Bookings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left block px-4 py-2 text-red-600 hover:bg-red-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800
">

                  Login
                </button>

              </>
            )}
          </div>

          {/* Hamburger */}
          <div className="md:hidden">
            <button
              className="p-2 rounded-md hover:bg-gray-800 transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-4 pb-4 space-y-2 bg-gray-800">
          {navLinks.map(link => renderNavLink(link.to, link.label, true))}
          {username ? (
            <>
              <Link
                to="/mybookings"
                className="block w-full text-left text-white bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-400"
              >
                My Bookings
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onLoginClick}
                className="w-full text-left bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Login
              </button>
              <Link
                to="/register"
                className="block w-full text-left bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
