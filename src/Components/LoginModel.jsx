import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import Swal from 'sweetalert2';

function Login({ isModalOpen, onClose }) {
    const [step, setStep] = useState('email'); // 'email', 'otp', or 'password'
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(600); // 10 minutes in seconds
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSignUpClick = () => {
        navigate('/register');
        onClose()

    };

    useEffect(() => {
        let interval;
        if (step === 'otp' && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);



    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('http://localhost:8080/user/sendLoginOtp', {
                recipient: email

            });

            if (response.status === 200) {
                setStep('otp');
                setTimer(600);
            }
        } catch (err) {
            // Log the error for debugging
            console.error('Error occurred while sending OTP:', err);

            // Handle different error statuses
            if (err.response) {
                switch (err.response.status) {
                    case 404:
                        setError(err.response.data.message || 'User  not found with this email. Please sign up.');
                        break;
                    case 400:
                        setError('Bad request. Please check your input and try again.');
                        break;
                    case 500:
                        setError('Server error. Please try again later.');
                        break;
                    default:
                        setError('An unexpected error occurred. Please try again.');
                }
            } else if (err.request) {
                // The request was made but no response was received
                setError('Network error. Please check your connection and try again.');
            } else {
                // Something happened in setting up the request
                setError('Error: ' + err.message);
            }
        }
    };




    const handleOtpChange = (e, idx) => {
        const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
        const newOtp = [...otp];
        newOtp[idx] = value;
        setOtp(newOtp);
        // Move to next input if value entered
        if (value && idx < 3) {
            document.getElementById(`otp-${idx + 1}`).focus();
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        const otpValue = otp.join('');
        // console.log('OTP Value:', otpValue);
        try {
            const response = await axios.post('http://localhost:8080/user/verify-login-otp', {
                email: email,
                otp: otpValue
            });

            console.log(response);

            const role = response.data.Role; // get role from response

            if (response.status === 200) {
                Swal.fire({ icon: 'success', title: 'Success!', text: 'OTP verified successfully!' });


                // Store in session
                sessionStorage.setItem("username", email);
                sessionStorage.setItem("role", role);

                // Navigate based on role
                if (role === "ADMIN") {
                    Swal.fire({ icon: 'success', title: 'Success!', text: 'Login successfully!' });
                    navigate("/admin");
                }
                else if (role === "TECHNICIAN" || role === "technician") {
                    Swal.fire({ icon: 'success', title: 'Success!', text: 'Login successfully!' });
                    navigate("/technician");
                } else {
                    Swal.fire({ icon: 'success', title: 'Success!', text: 'Login successfully!' });
                     onClose(); // close OTP modal
                }
                onClose();

                console.log("session username", sessionStorage);
                resetForm();
            } else if (response.status === 401) {
                alert(response.data);
            }

            else if (response.status === 404) {
                console.log(response.message);
                alert(response.message);
                onClose();
                resetForm();
            }
        } catch (err) {
            console.log("err", err);
            if (err.response && err.response.status === 404) {
                setError(err.response.data);
            } else {
                setError('Network error. Please try again.');
            }
        }

    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('http://localhost:8080/user/login', {
                email: email,
                password: password
            });

            console.log("response data:", response.data);
            if (response.status === 200) {
               Swal.fire({ icon: 'success', title: 'Success!', text: response.data });

                sessionStorage.setItem("username", email)

                if (response.data.includes("ADMIN")) {
                    sessionStorage.setItem("role", "ADMIN")
                    navigate("/admin/dashboard")
                }
                if (response.data.includes("TECHNICIAN")) {
                    sessionStorage.setItem("role", "TECHNICIAN")
                    navigate("/technician") 
                }


                onClose();
                resetForm();
            } if (response.status === 404) {
                Swal.fire({ icon: 'error', title: 'User not found!', text: 'Please sign up.' });

                onClose();
                resetForm();
            }


        } catch (err) {
            console.log("err", err)
            if (err.response) {
                setError(err.response.data || 'An error occurred. Please try again.');
            } else {
                setError('Network error. Please try again.');
            }
        }
    };

    const resetForm = () => {
        setStep('email');
        setOtp(['', '', '', '']);
        setEmail('');
        setPassword('');
        setError('');
    };

    const formatTime = (seconds) => {
        const m = String(Math.floor(seconds / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        return `${m}:${s}`;
    };

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center bg-capacity-50 justify-center z-50">
            <div className="modal-overlay absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
            <div className="bg-indigo-200  p-8 rounded-lg shadow-md w-full max-w-sm relative z-10">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                    &times;
                </button>
                <h2 className="text-2xl font-bold mb-6 text-center">FixMate-Home Maintenance Services</h2>
                <h5 className='text-center'>
                    Log in or{' '}
                    <span
                        className="text-blue-600 cursor-pointer no-underline"
                        onClick={handleSignUpClick}
                    >
                        SignUp
                    </span>
                </h5>
                {error && <div className="text-red-500 text-center mb-4">{error}</div>}
                {step === 'email' && (
                    <form onSubmit={handleEmailSubmit}>
                        <div className="mb-4 ">
                            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-lime-500 text-white px-4 py-2 rounded hover:bg-lime-700 transition duration-200"
                        >
                            Continue
                        </button>
                    </form>
                )}
                {step === 'otp' && (
                    <form onSubmit={handleOtpSubmit}>
                        <div className="mb-4 flex justify-between">
                            {otp.map((digit, idx) => (
                                <input
                                    key={idx}
                                    id={`otp-${idx}`}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    className="w-12 h-12 text-center border border-gray-300 rounded text-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={digit}
                                    onChange={e => handleOtpChange(e, idx)}
                                    disabled={step !== 'otp'}
                                />
                            ))}
                        </div>
                        <div className="mb-2 text-center text-gray-600 text-sm">
                            Time left: <span className="font-mono">{formatTime(timer)}</span>
                        </div>
                        <div className="mb-4 text-red-500 text-sm text-center">
                            {timer === 0 ? 'OTP expired. Please request a new one.' : ''}
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
                            disabled={otp.some(d => d === '') || timer === 0}
                        >
                            Submit OTP
                        </button>
                        <div className="mt-4 text-center">
                            <button
                                type="button"
                                className="text-blue-600 no-underline"
                                onClick={() => setStep('password')}
                            >
                                Login with password?
                            </button>
                        </div>
                    </form>
                )}
                {step === 'password' && (
                    <form onSubmit={handlePasswordSubmit}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your password"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
                        >
                            Login
                        </button>
                        <div className="mt-4 text-center">
                            <button
                                type="button"
                                className="text-blue-600 no-underline"
                                onClick={() => setStep('otp')}
                            >
                                Login with OTP?
                            </button>
                        </div>
                    </form>
                )}
                <div className="mt-4 text-xs text-gray-400 text-center">
                    By continue, you agree to our <a href="/terms-and-conditions" className="underline hover:text-blue-700">Terms &amp; Conditions</a>.
                </div>
            </div>

        </div>
    );
}

export default Login;
