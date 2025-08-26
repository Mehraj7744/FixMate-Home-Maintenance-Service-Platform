import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';


function Register() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        city: '',
        role: 'USER',
    });

    const [verifiedEmail, setVerifiedEmail] = useState(''); // New state for verified email
    const [emailVerified, setEmailVerified] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [recaptchaToken, setRecaptchaToken] = useState('');
    const [errors, setErrors] = useState({});
    const [serverMessage, setServerMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [timer, setTimer] = useState(120);

    const handleRecaptchaChange = (token) => {
        setRecaptchaToken(token);
    };

    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    useEffect(() => {
        let interval;
        if (otpSent && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [otpSent, timer]);


    const handleResendOtp = async () => {
        // Logic to resend OTP
        await handleVerifyEmail(); // Call the function to resend OTP
    };

    useEffect(() => {
        if (serverMessage) {
            const timeout = setTimeout(() => {
                setServerMessage('');
            }, 4000); // Clear message after 4 seconds
            return () => clearTimeout(timeout); // Cleanup timeout on unmount or when serverMessage changes
        }
    }, [serverMessage]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!formData.phoneNumber) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^[6789]\d{9}$/.test(formData.phoneNumber)) {
            newErrors.phoneNumber = 'Enter a valid 10 digit phone number';
        }
        if (!formData.city) newErrors.city = 'City is required';

        return newErrors;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setServerMessage('');
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        if (!emailVerified) {
            setServerMessage('Please verify your email first.');
            return;
        }

        try {
            const verifyResponse = await axios.post('http://localhost:8080/verify-recaptcha', {
                recaptchaToken
            });

            if (verifyResponse.status === 200) {
                const registrationResponse = await axios.post('http://localhost:8080/user/user-register', {
                    ...formData,
                    recaptchaToken
                });

                Swal.fire({ icon: 'success', title: 'Success!', text: registrationResponse.data });


                navigate("/")


                // Reset form data
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    phoneNumber: '',
                    city: '',
                });
                setRecaptchaToken('');
                setEmailVerified(false);
                setOtpSent(false);
                setOtp('');
                setVerifiedEmail(''); // Reset verified email
            } else {
                setServerMessage('reCAPTCHA verification failed');
            }
        } catch (error) {
            if (error.response && error.response.data) {
                setServerMessage(error.response.data);
            } else {
                setServerMessage('Network error. Please check your connection.');
            }
        }
    };

    const handleVerifyEmail = async () => {
        try {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {
            setServerMessage("Please enter a valid e‑mail address.");
            return; //  stop here – don't call the endpoint
        }
        
            const response1 = await axios.post('http://localhost:8080/user/sendRegistrationOtp', {
                recipient: formData.email
            });

            console.log("response", response1);
            if (response1.status === 409) {
                setServerMessage('Email already exists');
            } else if (response1.status === 200) {
                setServerMessage('OTP sent to your email');
                setOtpSent(true);
            } else if (response1.status === 500) {
                setServerMessage('Invalid email format');
            }
        } catch (err) {
            console.log("err", err);
            if (err.response && err.response.status === 409) {
                setServerMessage('Email already exists. Please use a different email.');
            } else if (err.response && err.response.status === 400) {
                setServerMessage('Invalid email format. Please enter a valid email address.');
            } else {
                setServerMessage('Something went wrong. Try again.');
            }
        }
    };

    // console.log('OTP:', otp);
    // console.log('Form Data:', formData);


    const handleSubmitOtp = async () => {
        

        try {
            const joinedOtp = otp.join('');
            const response = await axios.post('http://localhost:8080/user/verify-email', {
                email: formData.email,
                otp: joinedOtp
            });
            if (response.status === 200) {
                setEmailVerified(true);
                setVerifiedEmail(formData.email); // Set the verified email
                Swal.fire({ icon: 'success', title: 'Email Verified', text: 'Email verified successfully.' });

            }
        } catch (err) {
            setServerMessage('Invalid OTP');
        }
    };

    return (
        <div
            className="flex items-center justify-center p-6 h-screen  bg-center"
            style={{
                backgroundImage: "url('/Assets/registerBg.png')",
            }}
        >            <div className="bg-teal-100 bg-opacity-30 p-3 mt-15 rounded-lg shadow-md w-full max-w-xl ">
                <h1 className="text-2xl font-bold text-blue-500 mb-4 text-center">User Registration</h1>

                <form onSubmit={handleSubmit}>
                    {!emailVerified && (
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Email<span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="w-full px-3 py-2 border bg-teal-50 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                            <button
                                type="button"
                                className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                                onClick={handleVerifyEmail}
                            >
                                Verify Email
                            </button>
                            <div className="mt-4 text-xs text-gray-400 text-center">
                                By continue, you agree to our <a href="/terms-and-conditions" className="underline hover:text-blue-700">Terms &amp; Conditions</a>.
                            </div>
                        </div>
                    )}


                    {serverMessage && (
                        <div className={`mb-6 text-center text-lg font-medium ${serverMessage.toLowerCase().includes('success') ? 'text-green-600' : 'text-red-600'
                            }`}>
                            {serverMessage}
                        </div>
                    )}



                    {otpSent && !emailVerified && (
                        <div className="mb-4 p-4 border bg-opacity-30 border-gray-300 rounded bg-gray-100">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                            <div className="flex gap-1 items-center ">
                                {Array.from({ length: 4 }).map((_, idx) => (
                                    <input
                                        key={idx}
                                        type="text"
                                        maxLength={1}
                                        className="w-12 h-12 text-center border border-gray-300 rounded text-xl focus:outline-none focus:ring-2 focus:ring-blue-500 margin-right-2"
                                        placeholder="0"
                                        value={otp[idx] || ''} // Use the corresponding digit or an empty string
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1); // Allow only one digit
                                            const newOtp = [...otp];
                                            newOtp[idx] = value; // Update the specific index
                                            setOtp(newOtp);

                                            // Move to the next input if a digit is entered
                                            if (value && idx < 3) {
                                                document.getElementById(`otp-${idx + 1}`).focus();
                                            }
                                        }}
                                        id={`otp-${idx}`} // Unique ID for each input
                                    />
                                ))}
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                <button
                                    type="button"
                                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                                    onClick={handleSubmitOtp}
                                >
                                    Submit OTP
                                </button>
                                <div className="text-sm text-gray-600">
                                    Time left: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                                </div>
                                <button
                                    type="button"
                                    className="text-blue-600 no-underline"
                                    onClick={handleResendOtp}
                                    disabled={timer > 0} // Disable if timer is still running
                                >
                                    Resend OTP
                                </button>
                            </div>
                        </div>
                    )}


                    {emailVerified && (
                        <>
                            {/* Display verified email */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Verified Email</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={verifiedEmail} // Show verified email
                                    readOnly // Make it read-only
                                />
                            </div>

                            <div className="flex mb-4">
                                <div className="w-1/2 pr-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="firstName">First Name<span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your first name"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                    {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
                                </div>
                                <div className="w-1/2 pl-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your last name"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                    {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
                                </div>
                            </div>

                            <div className="flex mb-4 justify-between">

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phoneNumber">
                                        Phone Number<span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex">
                                        <span className="inline-flex items-center px-3 rounded-l border border-r-0 border-gray-300 bg-gray-100 text-gray-600 text-sm">
                                            +91
                                        </span>
                                        <input
                                            type="text"
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            className="w-full px-2 py-2 border border-gray-300 rounded-r focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Enter your phone number"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    {errors.phoneNumber && <p className="text-red-500 text-sm">{errors.phoneNumber}</p>}
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="city">
                                        City<span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-2 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select your city</option>
                                        <option value="Mumbai">Mumbai</option>
                                        <option value="Pune">Pune</option>
                                        <option value="Nagpur">Nagpur</option>
                                        <option value="Nashik">Nashik</option>
                                        <option value="Aurangabad">Aurangabad</option>
                                        <option value="Solapur">Solapur</option>
                                        <option value="Amravati">Amravati</option>
                                        <option value="Kolhapur">Kolhapur</option>
                                        <option value="Nanded">Nanded</option>
                                        <option value="Sangli">Sangli</option>
                                        <option value="Akola">Akola</option>
                                        <option value="Jalgaon">Jalgaon</option>
                                        <option value="Latur">Latur</option>
                                        <option value="Ahmednagar">Ahmednagar</option>
                                        <option value="Chandrapur">Chandrapur</option>
                                    </select>
                                    {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
                                </div>
                            </div>


                            <div className="flex mb-4">
                                {/* ───────── Password ───────── */}
                                <div className="w-1/2 pr-2 relative">
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-medium text-gray-700 mb-1"
                                    >
                                        Password<span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        required
                                        className="w-full px-3 py-2 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                    {/* eye button */}
                                    <button
                                        type="button"
                                        className="absolute right-3 top-9 text-gray-600"
                                        onMouseDown={() => setShowPassword(true)}
                                        onMouseUp={() => setShowPassword(false)}
                                        onMouseLeave={() => setShowPassword(false)}
                                    >
                                        👁
                                    </button>

                                    {errors.password && (
                                        <p className="text-red-500 text-sm">{errors.password}</p>
                                    )}
                                </div>

                                {/* ───────── Confirm Password ───────── */}
                                <div className="w-1/2 pl-2 relative">
                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-sm font-medium text-gray-700 mb-1"
                                    >
                                        Confirm Password<span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm your password"
                                        required
                                        className="w-full px-3 py-2 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                    {/* eye button */}
                                    <button
                                        type="button"
                                        className="absolute right-3 top-9 text-gray-600"
                                        onMouseDown={() => setShowConfirmPassword(true)}
                                        onMouseUp={() => setShowConfirmPassword(false)}
                                        onMouseLeave={() => setShowConfirmPassword(false)}
                                    >
                                        👁
                                    </button>

                                    {errors.confirmPassword && (
                                        <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
                                    )}
                                </div>
                            </div>
                            <div className="mb-6">
                                <ReCAPTCHA
                                    sitekey="6Lea2msrAAAAAFwAV2zKWLynOv8jzV3jJfxlMRwk"
                                    onChange={handleRecaptchaChange}
                                />
                            </div>
                            {serverMessage && (
                                <div className={`mb-6 text-center text-lg font-medium ${serverMessage.toLowerCase().includes('success') ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {serverMessage}
                                </div>
                            )}
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
                                disabled={!recaptchaToken}
                            >
                                Register
                            </button>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
}

export default Register;
