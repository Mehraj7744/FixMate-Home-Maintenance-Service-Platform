import { PhoneIcon, LocationMarkerIcon, InformationCircleIcon } from '@heroicons/react/solid';
import React, { useState } from "react";
import Swal from 'sweetalert2';

export default function Contact() {
  const [result, setResult] = useState("");
  const [errors, setErrors] = useState({});

  const validate = (name, email, message) => {
    const newErrors = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.length > 30) {
      newErrors.name = "Name cannot exceed 30 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    // Message validation
    const wordCount = message.trim().split(/\s+/).length;
    if (!message.trim()) {
      newErrors.message = "Message is required";
    } else if (wordCount > 150) {
      newErrors.message = "Message should not exceed 150 words";
    }

    return newErrors;
  };

  // Clear errors after 5 seconds
  React.useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const timer = setTimeout(() => setErrors({}), 3000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("");

    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const validationErrors = validate(name, email, message);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const formData = new FormData(form);

    try {
      const backendResponse = await fetch("http://localhost:8080/contact", {
        method: "POST",
        body: formData,
      });

      const backendData = await backendResponse.json();

      if (backendData.success) {
        const web3FormData = new FormData(form);
        web3FormData.append("access_key", "5f4480fd-3598-42bd-982b-e5a91fffebf9");

        const web3Response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: web3FormData,
        });

        const web3Data = await web3Response.json();

        if (web3Data.success) {
         Swal.fire({ icon: 'success', title: 'Success!', text: 'Message sent.' });
        } else {
          setResult(web3Data.message || "Error submitting to Web3Forms.");
        }
      } else {
        setResult(backendData.message || "Error submitting to your server.");
      }

      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
      setResult("An error occurred during submission.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-2">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 bg-cyan-100 rounded-lg shadow-lg p-8">
        {/* Contact Info Section */}
        <div className="flex flex-col gap-6 justify-center">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Contact Information</h2>
          <div className="flex items-start gap-4 bg-white rounded-lg shadow p-4">
            <div className="bg-blue-600 p-3 rounded-full flex items-center justify-center">
              <InformationCircleIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-black font-semibold uppercase mb-1">Email</h3>
              <p className="text-gray-700 text-sm">fixmate313@gmail.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4 bg-white rounded-lg shadow p-4">
            <div className="bg-blue-600 p-3 rounded-full flex items-center justify-center">
              <PhoneIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-black font-semibold uppercase mb-1">Phone</h3>
              <ul className="text-gray-700 text-sm">
                <li>+91 8830 123 456</li>
                <li>+91 8830 987 654</li>
              </ul>
            </div>
          </div>
          <div className="flex items-start gap-4 bg-white rounded-lg shadow p-4">
            <div className="bg-blue-600 p-3 rounded-full flex items-center justify-center">
              <LocationMarkerIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-black font-semibold uppercase mb-1">Office Location</h3>
              <ul className="text-gray-700 text-sm">
                <li>FixMate-Home Service Ltd.</li>
                <li>Katraj, Pune, Maharashtra 411046</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Contact Form Section */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center md:text-left">Get in Touch</h1>
          <form onSubmit={onSubmit} className="flex flex-col gap-2">
            <label htmlFor="name" className="font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter Your Name"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.name && <span className="text-sm text-red-600">{errors.name}</span>}

            <label htmlFor="email" className="font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Your Email"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && <span className="text-sm text-red-600">{errors.email}</span>}

            <label htmlFor="message" className="font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Write Your Message"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={5}
            ></textarea>
            {errors.message && <span className="text-sm text-red-600">{errors.message}</span>}

            <button
              type="submit"
              className="py-2 px-4 mt-2 bg-green-600 text-white font-semibold rounded hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
          {result && <span className="mt-4 text-center text-green-600 block">{result}</span>}
        </div>
      </div>
    </div>
  );
}
