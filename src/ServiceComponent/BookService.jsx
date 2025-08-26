import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function ServiceBookingPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        useremail: '',
        serviceid: '',
        address: '',
        contactNumber: '',
        preferredDate: '',
        timeslot: '',
        workDescription: '',
        remarks: '',
        paymentMode: '',
    });

    const [serverMessage, setServerMessage] = useState('');
    const [serviceDetails, setServiceDetails] = useState(null);
    const [serviceError, setServiceError] = useState('');

    useEffect(() => {
        const username = sessionStorage.getItem('username');
        if (!username) navigate('/');

        const pathParts = window.location.pathname.split('/');
        const serviceid = pathParts[pathParts.length - 1];
        setFormData(prev => ({ ...prev, useremail: username || '', serviceid }));
    }, [navigate]);

    useEffect(() => {
        if (!formData.serviceid) return;
        axios.get(`http://localhost:8080/servicesdata/${formData.serviceid}`)
            .then(res => {
                setServiceDetails(res.data);
                setServiceError('');
            })
            .catch(() => {
                setServiceDetails(null);
                setServiceError('Failed to fetch service details.');
            });
    }, [formData.serviceid]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const getTodayDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    const isToday = (dateStr) => dateStr === getTodayDate();
    const getCurrentMinutes = () => new Date().getHours() * 60 + new Date().getMinutes();

    const timeSlots = [
        { label: "8:00 AM - 10:00 AM", start: 480, end: 600 },
        { label: "10:00 AM - 12:00 PM", start: 600, end: 720 },
        { label: "12:00 PM - 2:00 PM", start: 720, end: 840 },
        { label: "2:00 PM - 4:00 PM", start: 840, end: 960 },
        { label: "4:00 PM - 6:00 PM", start: 960, end: 1080 },
        { label: "6:00 PM - 8:00 PM", start: 1080, end: 1200 },
    ];

    const availableTimeSlots = (!formData.preferredDate || !isToday(formData.preferredDate))
        ? timeSlots
        : timeSlots.filter(slot => slot.end > getCurrentMinutes());

    const startRazorpay = async (amount, onSuccess, onFailure) => {
        try {
            const { data: order } = await axios.post('http://localhost:8080/api/payments/create-order', { amount });
            const options = {
                key: 'rzp_test_v1mqAkNckoRgpm',
                amount: order.amount,
                currency: order.currency,
                name: 'My Home-Services',
                description: 'Service Booking',
                order_id: order.id,
                prefill: {
                    email: formData.useremail,
                    contact: formData.contactNumber,
                },
                handler: async (resp) => onSuccess(resp.razorpay_payment_id),
                modal: { ondismiss: () => onFailure() },
                theme: { color: '#F59E0B' },
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error(err);
            Swal.fire('Payment Error', 'Unable to start payment. Try again.', 'error');
            onFailure();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const submitBooking = async (paymentId = null) => {
            try {
                const body = {
                    user: { email: formData.useremail },
                    service: { id: parseInt(formData.serviceid, 10) },
                    address: formData.address,
                    contactNumber: formData.contactNumber,
                    preferredDate: formData.preferredDate,
                    timeslot: formData.timeslot,
                    remarks: formData.remarks,
                    workDescription: formData.workDescription,
                    paymentMode: formData.paymentMode,
                    paymentId,
                };
                const res = await axios.post('http://localhost:8080/service-requests', body);
                if (res.status === 201 || res.status === 200) {
                    Swal.fire('Success', 'Service booking successful!', 'success').then(() => navigate('/mybookings'));
                }
            } catch (error) {
                const msg = error.response?.data?.message || 'Something went wrong.';
                Swal.fire('Error', msg, 'error');
            }
        };

        if (formData.paymentMode === 'cash') {
            await submitBooking();
        } else {
            const amountPaise = serviceDetails.basePrice * 100;
            await startRazorpay(amountPaise, submitBooking, () => {
                Swal.fire('Cancelled', 'Payment was not completed.', 'info');
            });
        }
    };

    return (
        <div className="min-h-screen bg-cyan-100 py-10">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3">
                <div className="md:w-1/2 bg-gradient-to-br from-blue-50 to-yellow-50 rounded shadow border border-gray-200 p-8">
                    {serviceError ? (
                        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 w-full text-center">{serviceError}</div>
                    ) : serviceDetails ? (
                        <div className="w-full max-w-md mx-auto text-center">
                            <div className="bg-yellow-100 p-10 rounded-lg shadow mb-6">Service Img</div>
                            <h2 className="text-2xl font-bold text-blue-900">{serviceDetails.name}</h2>
                            <p className="text-gray-700 mt-2">Category: {serviceDetails.category}</p>
                            <p className="text-green-700 font-semibold text-lg">₹{serviceDetails.basePrice}</p>
                            <p className="mt-4 text-gray-800">{serviceDetails.description}</p>
                        </div>
                    ) : (
                        <div className="text-gray-500 text-center w-full">Loading service details...</div>
                    )}
                </div>

                <div className="md:w-1/2 bg-white rounded shadow border border-gray-200 p-8">
                    <h2 className="text-2xl font-semibold text-blue-800 mb-6 text-center">Book This Service</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <textarea name="workDescription" value={formData.workDescription} onChange={handleChange} required placeholder="Describe your work" className="w-full px-2 py-2 border rounded resize-none" rows={3} />
                        <textarea name="address" value={formData.address} onChange={handleChange} required placeholder="Enter your address" className="w-full px-3 py-2 border rounded resize-none" rows={2} />
                        <div className="flex">
                            <span className="inline-flex items-center px-3 border bg-gray-100">+91</span>
                            <input type="text" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required pattern="[0-9]{10}" maxLength={10} placeholder="Technician will contact on this number" className="w-full px-3 py-2 border rounded-r" />
                        </div>
                        <div className="flex gap-4">
                            <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} min={getTodayDate()} required className="w-full px-3 py-2 border rounded" />
                            <select name="timeslot" value={formData.timeslot} onChange={handleChange} required className="w-full px-3 py-2 border rounded">
                                <option value="">Select a time slot</option>
                                {availableTimeSlots.map(slot => (
                                    <option key={slot.label} value={slot.label}>{slot.label}</option>
                                ))}
                            </select>
                        </div>
                        <select name="paymentMode" value={formData.paymentMode} onChange={handleChange} required className="w-full px-3 py-2 border rounded">
                            <option value="">Select payment mode</option>
                            <option value="cash">Cash</option>
                            <option value="upi" disabled>UPI / Online (Coming Soon)</option>
                        </select>
                        <button type="submit" className="w-full bg-yellow-500 text-white font-semibold py-2 rounded hover:bg-yellow-600">Submit Request</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ServiceBookingPage;
