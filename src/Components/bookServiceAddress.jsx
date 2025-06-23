import React, { useEffect, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

function Register() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phoneNumber: '',
        pincode: '',
        state: '',
        district: '',
        subdistrict: '',
        address: '',
    });
    const [recaptchaToken, setRecaptchaToken] = useState('');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleRecaptchaChange = (token) => {
        setRecaptchaToken(token);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Fetch location details when pincode changes and has 6 digits
    useEffect(() => {
        const fetchPincodeDetails = async () => {
            if (formData.pincode.length === 6) {
                setIsLoading(true);
                try {
                    const response = await fetch(`https://api.postalpincode.in/pincode/${formData.pincode}`);
                    const data = await response.json();
                    
                    if (data[0].Status === 'Success') {
                        const postOffice = data[0].PostOffice[0];
                        setFormData(prev => ({
                            ...prev,
                            state: postOffice.State,
                            district: postOffice.District,
                            subdistrict: postOffice.Block || postOffice.Taluk || '',
                        }));
                    } else {
                        setErrors(prev => ({ ...prev, pincode: 'Invalid pincode' }));
                    }
                } catch (error) {
                    console.error('Failed to fetch pincode details:', error);
                    setErrors(prev => ({ ...prev, pincode: 'Failed to fetch details' }));
                } finally {
                    setIsLoading(false);
                }
            }
        };

        fetchPincodeDetails();
    }, [formData.pincode]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.password) newErrors.password = 'Password is required';
        if (!formData.phoneNumber) newErrors.phoneNumber = 'Phone number is required';
        if (!formData.pincode) newErrors.pincode = 'Pincode is required';
        else if (formData.pincode.length !== 6) newErrors.pincode = 'Pincode must be 6 digits';
        if (!formData.address) newErrors.address = 'Address is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm() && recaptchaToken) {
            console.log('Form submitted:', formData);
            // Submit to your backend here
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
                <form onSubmit={handleSubmit}>
                    {/* Existing fields (firstName, lastName, email, password, phoneNumber) */}
                    {/* ... */}

                    {/* Pincode Field */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="pincode">
                            Pincode
                        </label>
                        <input
                            type="text"
                            id="pincode"
                            name="pincode"
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter 6-digit pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            maxLength="6"
                            required
                        />
                        {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                        {isLoading && formData.pincode.length === 6 && (
                            <p className="text-blue-500 text-sm mt-1">Fetching details...</p>
                        )}
                    </div>

                    {/* Auto-filled Location Fields */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100"
                            value={formData.state}
                            readOnly
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100"
                            value={formData.district}
                            readOnly
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Subdistrict</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100"
                            value={formData.subdistrict}
                            readOnly
                        />
                    </div>

                    {/* Address Field */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="address">
                            Street Address
                        </label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="House no, street, locality"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                    </div>

                    {/* reCAPTCHA and Submit Button */}
                    <div className="mb-6">
                        <ReCAPTCHA
                            sitekey="6LcxiWkrAAAAAEZUxvFYb6b_-W_vOKLtQr65ce4q"
                            onChange={handleRecaptchaChange}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200 disabled:opacity-50"
                        disabled={!recaptchaToken}
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;
