import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [captchaToken, setCaptchaToken] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form data
    const { name, email, phone, subject, message } = formData;
    if (!name || !email || !phone || !subject || !message || !captchaToken) {
      setErrorMessage("Please fill all fields and verify reCAPTCHA.");
      return;
    }

    // Prepare the data for submission
    const formBody = new URLSearchParams({
      ...formData,
      access_key: "5f4480fd-3598-42bd-982b-e5a91fffebf9", // Keep this secret
      "g-recaptcha-response": captchaToken,
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      });

      if (response.ok) {
        alert("Form submitted successfully!");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setCaptchaToken("");
      } else {
        throw new Error("Network response was not ok.");
      }
    } catch (error) {
      setErrorMessage("Failed to submit the form. Please try again.");
    }
  };

  return (
    <div className="bg-white">
      <section className="max-w-4xl mx-auto px-6 pt-12 text-center">
        <h2 className="text-3xl font-extrabold mb-2">Contact Us</h2>
        <p className="font-semibold mb-6">Any questions or remarks? Just write us a message!</p>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <form className="flex flex-col gap-4 max-w-2xl mx-auto" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Full Name"
            className="flex-1 py-2 px-4 rounded bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              name="email"
              placeholder="Enter a valid email address"
              className="flex-1 py-2 px-4 rounded bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              className="flex-1 py-2 px-4 rounded bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Enter Subject"
            className="flex-1 py-2 px-4 rounded bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Enter Message"
            className="flex-1 py-3 px-4 rounded bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <ReCAPTCHA
            sitekey="6LcrPWorAAAAABrzFS7R36ViQdEyYxhxIB6wmsQ0" // Update with your site key
            onChange={setCaptchaToken}
          />
          <button
            type="submit"
            className="mt-6 w-full max-w-2l mx-auto py-3 bg-blue-600 hover:bg-purple-600 text-white font-semibold rounded-full tracking-widest transition"
          >
            SUBMIT
          </button>
        </form>
      </section>

      {/* Info Section */}
      <section className="bg-gray-200 mt-16 pt-10 pb-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center sm:items-start space-y-10 sm:space-y-0">
          {/* About Club */}
          <div className="bg-white rounded-lg p-6 flex flex-col items-center sm:items-start sm:flex-1">
            <div className="bg-blue-600 p-4 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v8l6-4-6-4z"></path>
              </svg>
            </div>
            <h3 className="text-black font-semibold mb-1 uppercase text-center sm:text-left">ABOUT FIXMATE</h3>
            <ul className="text-sm text-gray-700 leading-relaxed text-center sm:text-left">
              <li>Home Maintenance</li>
              <li>Home Services</li>
            </ul>
          </div>

          {/* Phone (Landline) */}
          <div className="bg-white rounded-lg p-6 flex flex-col items-center sm:items-start sm:flex-1">
            <div className="bg-blue-600 p-4 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 9l3 3m0 0l-3 3m3-3H6m12 0a9 9 0 01-10.8 8.9m6.7-9.6l3.5-3.5" ></path>
              </svg>
            </div>
            <h3 className="text-black font-semibold mb-1 uppercase text-center sm:text-left">PHONE</h3>
            <ul className="text-sm text-gray-700 leading-relaxed text-center sm:text-left">
              <li>+91 8830 123 456</li>
              <li>+91 8830 987 654</li>
            </ul>
          </div>

          {/* Our Office Location */}
          <div className="bg-white rounded-lg p-6 flex flex-col items-center sm:items-start sm:flex-1">
            <div className="bg-blue-600 p-4 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.5-3 7-3 7-7a7 7 0 10-14 0c0 4 5.5 4 7 7z"></path>
                <circle cx="12" cy="11" r="2" fill="white" />
              </svg>
            </div>
            <h3 className="text-black font-semibold mb-1 uppercase text-center sm:text-left">OUR OFFICE LOCATION</h3>
            <ul className="text-sm text-gray-700 leading-relaxed text-center sm:text-left">
              <li>FixMate-Home Service Ltd.</li>
              <li>Katraj, Pune, Maharashtra 411046</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom cyan bar */}
      <div className="bg-cyan-500 h-12" />
    </div>
  );
};

export default ContactForm;
