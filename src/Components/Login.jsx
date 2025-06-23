// import React, { useState, useEffect } from 'react';

// function Login({ isModalOpen, onClose }) {
//     const [step, setStep] = useState('email'); // 'email' or 'otp'
//     const [email, setEmail] = useState('');
//     const [otp, setOtp] = useState(['', '', '', '']);
//     const [timer, setTimer] = useState(600); // 10 minutes in seconds
//     const [error, setError] = useState('');

//     useEffect(() => {
//         let interval;
//         if (step === 'otp' && timer > 0) {
//             interval = setInterval(() => setTimer(t => t - 1), 1000);
//         }
//         return () => clearInterval(interval);
//     }, [step, timer]);

//     const handleEmailSubmit = async (e) => {
//         e.preventDefault();
//         setError(''); // Reset error message

//         try {
//             const response = await fetch('http://localhost:8080/user/verifyemail', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ email }),
//             });

//             if (!response.notFound && response.ok) {
//                 throw new Error('Email not found or other error');
//             }

//             // If the email is valid, proceed to OTP step
//             setStep('otp');
//             setTimer(600);
//         } catch (err) {
//             setError(err.message); // Set error message to display
//         }
//     };

//     const handleOtpChange = (e, idx) => {
//         const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
//         const newOtp = [...otp];
//         newOtp[idx] = value;
//         setOtp(newOtp);
//         // Move to next input if value entered
//         if (value && idx < 3) {
//             document.getElementById(`otp-${idx + 1}`).focus();
//         }
//     };

//     const handleOtpSubmit = (e) => {
//         e.preventDefault();
//         // TODO: Verify OTP
//         alert('OTP submitted!');
//         onClose();
//         setStep('email');
//         setOtp(['', '', '', '']);
//         setEmail('');
//     };

//     const formatTime = (seconds) => {
//         const m = String(Math.floor(seconds / 60)).padStart(2, '0');
//         const s = String(seconds % 60).padStart(2, '0');
//         return `${m}:${s}`;
//     };

//     if (!isModalOpen) return null;

//     return (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//             <div className="modal-overlay absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
//             <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm relative z-10">
//                 <button
//                     onClick={onClose}
//                     className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//                 >
//                     &times;
//                 </button>
//                 <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
//                 {error && <div className="text-red-500 text-center mb-4">{error}</div>}
//                 {step === 'email' ? (
//                     <form onSubmit={handleEmailSubmit}>
//                         <div className="mb-4">
//                             <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Email</label>
//                             <input
//                                 type="email"
//                                 id="email"
//                                 className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                 placeholder="Enter your email"
//                                 required
//                                 value={email}
//                                 onChange={e => setEmail(e.target.value)}
//                             />
//                         </div>
//                         <button
//                             type="submit"
//                             className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
//                         >
//                             Verify Email
//                         </button>
//                     </form>
//                 ) : (
//                     <form onSubmit={handleOtpSubmit}>
//                         <div className="mb-4 flex justify-between">
//                             {otp.map((digit, idx) => (
//                                 <input
//                                     key={idx}
//                                     id={`otp-${idx}`}
//                                     type="text"
//                                     inputMode="numeric"
//                                     maxLength={1}
//                                     className="w-12 h-12 text-center border border-gray-300 rounded text-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                     value={digit}
//                                     onChange={e => handleOtpChange(e, idx)}
//                                 />
//                             ))}
//                         </div>
//                         <div className="mb-2 text-center text-gray-600 text-sm">
//                             Time left: <span className="font-mono">{formatTime(timer)}</span>
//                         </div>
//                         <button
//                             type="submit"
//                             className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
//                             disabled={otp.some(d => d === '') || timer === 0}
//                         >
//                             Submit OTP
//                         </button>
//                     </form>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Login;

// This is temporary

import React, { useState, useEffect } from 'react';

function Login({ isModalOpen, onClose }) {
const [step, setStep] = useState('email'); // 'email' or 'otp'
const [email, setEmail] = useState('');
const [otp, setOtp] = useState(['', '', '', '']);
const [timer, setTimer] = useState(600); // 10 minutes in seconds

useEffect(() => {
    let interval;
    if (step === 'otp' && timer > 0) {
        interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
}, [step, timer]);

const handleEmailSubmit = (e) => {
    e.preventDefault();
    // TODO: Send OTP to email
    setStep('otp');
    setTimer(600);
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

const handleOtpSubmit = (e) => {
    e.preventDefault();
    // TODO: Verify OTP
    alert('OTP submitted!');
    onClose();
    setStep('email');
    setOtp(['', '', '', '']);
    setEmail('');
};

const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
};

if (!isModalOpen) return null;

return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="modal-overlay absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm relative z-10">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
                &times;
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
            {step === 'email' ? (
                <form onSubmit={handleEmailSubmit}>
                    <div className="mb-4">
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
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
                    >
                        Verify Email
                    </button>
                </form>
            ) : (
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
                            />
                        ))}
                    </div>
                    <div className="mb-2 text-center text-gray-600 text-sm">
                        Time left: <span className="font-mono">{formatTime(timer)}</span>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
                        disabled={otp.some(d => d === '') || timer === 0}
                    >
                        Submit OTP
                    </button>
                </form>
            )}
        </div>
    </div>
);
} export default Login;