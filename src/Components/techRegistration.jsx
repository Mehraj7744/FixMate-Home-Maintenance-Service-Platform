import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';

import { useNavigate } from 'react-router-dom';




const BecomeTechnician = () => {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    adhaarNumber: '',
    serviceType: '',
    certificationNumber: '',
    yearsofExperience: '',
    hourlyRate: '',
    address: {
      houseNo: '',
      locality: '',
      city: '',
      subDistrict: '',
      district: '',
      state: '',
      pincode: ''
    }
  });
  const [step, setStep] = useState(1);

  const constructAddressString = (addressObj) => {
    const {
      houseNo,
      locality,
      city,
      subDistrict,
      district,
      state,
      pincode
    } = addressObj; // Accessing the nested address object
    return `${houseNo}, ${locality}, ${city}, ${subDistrict}, ${district}, ${state} - ${pincode}`;
  };

  const [errors, setErrors] = useState({});

  const [serverMessage, setServerMessage] = useState('');

  // Timeout server message after 5 seconds
  React.useEffect(() => {
    if (serverMessage) {
      const timer = setTimeout(() => setServerMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [serverMessage]);


  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']); // For OTP input
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);



  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'pincode') {
      handlePincodeChange(e);
    } else if (['houseNo', 'locality', 'subDistrict', 'district', 'state', 'city'].includes(name)) {
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePincodeChange = async (e) => {
    const pincode = e.target.value;
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        pincode
      }
    }));

    if (pincode.length === 6) {
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const data = await response.json();
        if (data[0].Status === 'Success') {
          const postOffice = data[0].PostOffice[0];
          setFormData(prev => ({
            ...prev,
            address: {
              ...prev.address,
              city: postOffice.Name,
              subDistrict: postOffice.Block || '',
              district: postOffice.District,
              state: postOffice.State
            }
          }));
        } else {
          alert('Invalid Pincode');
        }
      } catch (error) {
        console.error('Error fetching address from pincode:', error);
      }
    }
  };

  const handleVerifyEmail = async () => {

    if (!formData.email || formData.email.trim() === '') {
      setServerMessage('Please enter your email first.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:8080/user/sendRegistrationOtp', {
        recipient: formData.email
      });
      if (response.status === 200) {
        setServerMessage('OTP sent to your email');
        setOtpSent(true);
      } else if (response.status === 409) {
        setServerMessage('Email already exists. Please use a different email.');
      } else {
        setServerMessage('Invalid email format');
      }
    } catch (err) {
      // console.log(err);
      if (err.response && err.response.status === 409) {
        setServerMessage('Email already exists. Please use a different email.');
      } else {
        setServerMessage('Something went wrong at our server.');
      }
    }
  };

  const handleSubmitOtp = async () => {
    try {
      const joinedOtp = otp.join('');
      const response = await axios.post('http://localhost:8080/user/verify-email', {
        email: formData.email,
        otp: joinedOtp
      });
      if (response.status === 200) {
        setEmailVerified(true);
        setServerMessage('Email verified successfully');
        setStep(step + 1); // Move to the next step
      }
    } catch (err) {
      setServerMessage('Invalid OTP. Please try again.');
    }
  };

  const handleNext = () => {
    const validationErrors = validateStep(step);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const validateStep = (currentStep) => {
    const newErrors = {};
    if (currentStep === 1) if (!formData.email) newErrors.email = 'Email is required';
    if (currentStep === 1 && !emailVerified) newErrors.email = 'Email must be verified';
    if (currentStep === 2) {
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.phoneNumber) {
        newErrors.phoneNumber = 'Phone number is required';
      } else if (!/^[6789]\d{9}$/.test(formData.phoneNumber)) {
        newErrors.phoneNumber = 'Enter valid 10 digit number';
      }
    }
    if (currentStep === 3) {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (currentStep === 4) {
      if (!formData.adhaarNumber) {
        newErrors.adhaarNumber = 'Aadhaar number is required';
      } else if (!/^\d{12}$/.test(formData.adhaarNumber)) {
        newErrors.adhaarNumber = 'Aadhaar number must be 12 digits';
      }
      if (!formData.serviceType) newErrors.serviceType = 'Service type is required';
      if (!formData.certificationNumber) {
        newErrors.certificationNumber = 'Certification number is required';
      } else if (formData.certificationNumber.length < 6 || formData.certificationNumber.length > 16) {
        newErrors.certificationNumber = 'Certification number must be between 6 and 16 characters';
      } else if (formData.certificationNumber !== formData.certificationNumber.toUpperCase()) {
        newErrors.certificationNumber = 'Certification number must be uppercase';
      }
      if (!formData.yearsofExperience) newErrors.yearsofExperience = 'Years of experience is required';
      if (!formData.hourlyRate) newErrors.hourlyRate = 'Hourly rate is required';
    }
    if (currentStep === 5) {
      if (!formData.address.houseNo) newErrors.houseNo = 'House number is required';
      if (!formData.address.locality) {
        newErrors.locality = 'Locality is required';
      } else if (formData.address.locality.length < 3 || formData.address.locality.length > 12) {
        newErrors.locality = 'Locality must be between 3 and 12 characters';
      }
      if (!formData.address.pincode) {
        newErrors.pincode = 'Pincode is required';
      } else if (!/^\d{6}$/.test(formData.address.pincode)) {
        newErrors.pincode = 'Pincode must be exactly 6 digits';
      }
      if (!recaptchaToken) newErrors.recaptcha = 'Please complete the reCAPTCHA';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalErrors = validateStep(step);
    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      return;
    }

    const submissionData = {
      ...formData,
      city: constructAddressString(formData.address), // Convert address object to string
      role: 'TECHNICIAN', // Assuming the role is technician, change as needed

    };

    console.log('Submission Data:', submissionData);
    try {
      const response = await fetch('http://localhost:8080/technicians/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      console.log(response)




      if (response.ok || response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Form Submitted',
          text: 'Form submitted successfully. Please log in to continue.',
          confirmButtonText: 'OK'
        }).then(() => {
          navigate('/');
        });



        // Redirect to login page after successful submission
        setFormData({
          email: '',
          firstName: '',
          lastName: '',
          phoneNumber: '',
          password: '',
          confirmPassword: '',
          adhaarNumber: '',
          serviceType: '',
          certificationNumber: '',
          yearsofExperience: '',
          hourlyRate: '',
          address: {
            houseNo: '',
            locality: '',
            city: '',
            subDistrict: '',
            district: '',
            state: '',
            pincode: ''
          }
        });
      }
      else if (response.status === 409) {
        setServerMessage("adhar number or phone number already exist")
      }
      else {
        setServerMessage("something went wrong")
      }
    } catch (error) {

      setServerMessage("something went wrong try again")
    }

  };
  const navigate = useNavigate();

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
  };

  return (
    <div className="p-6 rounded-lg shadow-md items-center w-full max-w-xl bg-cyan-100">
      <h1 className="text-2xl font-bold text-blue-600 mb-4 text-center">Technician Application</h1>
      <p className="text-red-500 text-sm mb-4">{Object.values(errors).join(', ')}</p>
      {serverMessage && <p className={`mt-4 text-lg ${serverMessage.includes('success') ? 'text-green-600' : 'text-red-600'}`}>{serverMessage}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 && (
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email<span className="text-red-500">*</span></label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            <button type="button" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={handleVerifyEmail}>Verify Email</button>
          </div>
        )}

        {otpSent && !emailVerified && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP<span className="text-red-500">*</span></label>
            <div className="flex gap-1">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  className="w-12 h-12 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={digit}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
                    const newOtp = [...otp];
                    newOtp[index] = value;
                    setOtp(newOtp);
                    if (value && index < 3) {
                      document.getElementById(`otp-${index + 1}`).focus();
                    }
                  }}
                  id={`otp-${index}`}
                />
              ))}
            </div>
            <button type="button" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={handleSubmitOtp}>Submit OTP</button>
          </div>
        )}

        {step === 2 && emailVerified && (
          <div>
            <div className="flex mb-2 gap-5">
              <div className="mb-2">
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
              </div>

              <div className="mb-2">
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
              </div>
            </div>

            <div className="flex mb-2 gap-5">
              <div className="mb-2">
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">Phone Number<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="phoneNumber"
                  name="phoneNumber"
                  className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                />
                {errors.phoneNumber && <p className="text-red-500 text-sm">{errors.phoneNumber}</p>}
              </div>

              {/* <div className="mb-2">
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">City<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
                {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
              </div> */}
            </div>
            <button type="button" className="mt-4 bg-blue-600 text-white mx-4 px-4 py-2 rounded hover:bg-blue-700" onClick={handlePrevious}>Previous</button>

            <button type="button" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={handleNext}>Next</button>
          </div>
        )}

        {step === 3 && emailVerified && (
          <div>
            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password<span className="text-red-500">*</span></label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button type="button" className="text-sm text-blue-600" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            <div className="mb-4">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">Confirm Password<span className="text-red-500">*</span></label>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <button type="button" className="text-sm text-blue-600" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
              {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
            </div>

            <button type="button" className="mt-4 bg-blue-600 text-white mx-4 px-4 py-2 rounded hover:bg-blue-700" onClick={handlePrevious}>Previous</button>

            <button type="button" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={handleNext}>Next</button>
          </div>
        )}

        {step === 4 && emailVerified && (
          <div>
            <div className="mb-2">
              <label htmlFor="adhaarNumber" className="block text-sm font-medium text-gray-700 mb-2">Aadhaar Number<span className="text-red-500">*</span></label>
              <input
                type="text"
                id="adhaarNumber"
                name="adhaarNumber"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.adhaarNumber}
                onChange={handleChange}
                required
              />
              {errors.adhaarNumber && <p className="text-red-500 text-sm">{errors.adhaarNumber}</p>}
            </div>

            <div className="mb-2 flex items-center gap-5">
              <div className="mb-2">
                <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-2">Service Type<span className="text-red-500">*</span></label>
                <select
                  id="serviceType"
                  name="serviceType"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrician">Electrician</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Painting">Painting</option>
                  <option value="AC Repair">AC Repair</option>
                  <option value="Carpentry">Carpentry</option>
                  <option value="Appliance Repair">Appliance Repair</option>
                </select>
                {errors.serviceType && <p className="text-red-500 text-sm">{errors.serviceType}</p>}
              </div>
              <div className="mb-2 flex items-center gap-5">        <div className="mb-2">
                <label htmlFor="yearsofExperience" className="block text-sm font-medium text-gray-700 mb-2">Years of Experience<span className="text-red-500">*</span></label>
                <select
                  id="yearsofExperience"
                  name="yearsofExperience"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.yearsofExperience}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select experience</option>
                  <option value="0">Less than 1 year</option>
                  <option value="1-3">1 to 3 years</option>
                  <option value="4-6">4 to 6 years</option>
                  <option value="7-10">7 to 10 years</option>
                  <option value="11-15">11 to 15 years</option>
                  <option value="16-20">16 to 20 years</option>
                  <option value="21-25">21 to 25 years</option>
                  <option value="25+">More than 25 years</option>
                </select>
                {errors.yearsofExperience && <p className="text-red-500 text-sm">{errors.yearsofExperience}</p>}
              </div>

                <div className="mb-2">
                  <label htmlFor="hourlyRate" className="block text-sm font-medium text-gray-700 mb-2">
                    Hourly Rate<span className="text-red-500">*</span>
                  </label>
                  <select
                    id="hourlyRate"
                    name="hourlyRate"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.hourlyRate}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Hourly Rate</option>
                    {[...Array(10)].map((_, index) => {
                      const rate = (index + 1) * 100;
                      return (
                        <option key={rate} value={rate}>
                          Rs {rate}
                        </option>
                      );
                    })}
                  </select>
                  {errors.hourlyRate && <p className="text-red-500 text-sm">{errors.hourlyRate}</p>}
                </div>

              </div>


              <div className="mb-2">
                <label htmlFor="certificationNumber" className="block text-sm font-medium text-gray-700 mb-2">Certification Number<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="certificationNumber"
                  name="certificationNumber"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.certificationNumber}
                  onChange={handleChange}
                  required
                />
                {errors.certificationNumber && <p className="text-red-500 text-sm">{errors.certificationNumber}</p>}
              </div>




            </div>

            <button type="button" className="mt-4 bg-blue-600 text-white mx-4 px-4 py-2 rounded hover:bg-blue-700" onClick={handlePrevious}>Previous</button>

            <button type="button" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={handleNext}>Next</button>
          </div>
        )}

        {step === 5 && (
          <>
            <div className="mb-2">
              <label htmlFor="houseNo" className="block text-sm font-medium text-gray-700 mb-1">House No.<span className="text-red-500">*</span></label>
              <input
                type="text"
                id="houseNo"
                name="houseNo"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.address.houseNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="locality" className="block text-sm font-medium text-gray-700 mb-1">Locality<span className="text-red-500">*</span></label>
              <input
                type="text"
                id="locality"
                name="locality"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.address.locality}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-1">Pincode<span className="text-red-500">*</span></label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.address.pincode}
                onChange={handlePincodeChange}
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City/Village<span className="text-red-500">*</span></label>
              <input
                type="text"
                id="city"
                name="city"
                className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
                value={formData.address.city}
                readOnly
              />
            </div>

            <div className="flex mb-2 justify-between gap-1">
              <div className="mb-2">
                <label htmlFor="subDistrict" className="block text-sm font-medium text-gray-700 mb-1">Sub-District</label>
                <input
                  type="text"
                  id="subDistrict"
                  name="subDistrict"
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
                  value={formData.address.subDistrict}
                  readOnly
                />
              </div>

              <div className="mb-2">
                <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-1">District</label>
                <input
                  type="text"
                  id="district"
                  name="district"
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
                  value={formData.address.district}
                  readOnly
                />
              </div>

              <div className="mb-2">
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
                  value={formData.address.state}
                  readOnly
                />
              </div>
            </div>

            <ReCAPTCHA
              sitekey="6Lea2msrAAAAAFwAV2zKWLynOv8jzV3jJfxlMRwk"
              onChange={handleRecaptchaChange}
            />
            {serverMessage && <p className={`mt-4 text-lg ${serverMessage.includes('success') ? 'text-green-600' : 'text-red-600'}`}>{serverMessage}</p>}

            <button type="button" className="mt-4 bg-blue-600 text-white mx-4 px-4 py-2 rounded hover:bg-blue-700" onClick={handlePrevious}>Previous</button>

            <button type="submit" className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" disabled={!recaptchaToken}>Submit</button>
          </>
        )}
      </form>
    </div>
  );
};

export default BecomeTechnician;