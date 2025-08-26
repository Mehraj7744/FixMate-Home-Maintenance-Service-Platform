import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center no-underline mb-4">
              <i className="fas fa-tools text-blue-400 no-underline text-2xl mr-2"></i>
              <span className="font-bold text-xl ">FixMate</span>
            </Link>
            <p className="text-gray-400 mb-4">
              Your trusted partner for all repair and maintenance services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/technicians" className="text-gray-400 hover:text-white">Our Technicians</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-400 hover:text-white">AC Repair</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Plumbing</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Electrical</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Appliance Repair</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt text-blue-400 mt-1 mr-3"></i>
                <span className="text-gray-400">Katraj, Pune</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-phone-alt text-blue-400 mt-1 mr-3"></i>
                <a
                  href="https://wa.me/918830834157"
                  className="text-gray-400 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 8830834157
                </a>
              </li>
              <li className="flex items-start">
                <i className="fas fa-envelope text-blue-400 mt-1 mr-3"></i>
                <a
                  href="mailto:info.fixmate1@gmail.com"
                  className="text-gray-400 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  info.fixmate1@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} FixMate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
