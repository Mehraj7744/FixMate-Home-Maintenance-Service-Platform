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
import Login from './Components/Login';
import Register from './Components/Register';
import ContactForm from './Components/ContactForm';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contactus" element={<ContactForm />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
