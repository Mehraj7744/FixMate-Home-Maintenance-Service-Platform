import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS
import reportWebVitals from './reportWebVitals';

// Import your components
import Home from './Home';
import About from './About';
// import Contact from './Contact';
import NotFound from './NotFound'; // Optional 404 page
import Services from './Services';
import Layout from './Components/Layout';

import HelpPage from './Components/Help';
import Login from './Components/LoginModel';
import Register from './Components/Register';
import ContactForm from './Components/ContactForm';
import BecomeTechnician from './TechComponents/BecomTechnician';
import TermsAndCondition from './Components/TermAndCondition';
import ServiceBookingPage from './ServiceComponent/BookService';
import MyBookings from './ServiceComponent/MyBookingsPage';
import AdminDashboard from './Admin/AdminDashboard';
import UsersOnAdmin from './Admin/AdminUsersPage';
import ServicesOnAdmin from './Admin/ServicesOnAdmin';
import SupportEnquires from './Admin/SupportEnquiryPage';
import PendingServiceRequest from './Admin/PendingServiceRequest';
import TechDashboard from './Technician/TechnicianDashboard';
import TechnicianProfile from './Technician/TechnicianProfile';
import TechServiceRequests from './Technician/TechServiceRequests';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="becomeTechnician" element={<BecomeTechnician />} />
          <Route path="services" element={<Services />} />
          <Route path="contactus" element={<ContactForm />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="/booking/:id" element={<ServiceBookingPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="/admin/users" element={<UsersOnAdmin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/services" element={<ServicesOnAdmin />} />
          <Route path="/admin/support" element={<SupportEnquires />} />
           <Route path="/admin/pendingServices" element={<PendingServiceRequest />} />
            <Route path="/technician" element={<TechDashboard />} />
            <Route path="/technician/profile" element={<TechnicianProfile />} />
            <Route path="/technician/home" element={<TechDashboard />} />
            <Route path="/technician/servicesRequests" element={<TechServiceRequests />} />


          <Route path="login" element={<Login />} />
          <Route path="mybookings" element={<MyBookings />} />
          <Route path="register" element={<Register />} />
          <Route path="terms-and-conditions" element={<TermsAndCondition />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
