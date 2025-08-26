import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const email = sessionStorage.getItem("username");
        if (!email) {
            navigate("/");
            return;
        }

        fetch(`http://localhost:8080/service-requests/email?email=${encodeURIComponent(email)}`)
            .then((res) => res.json())
            .then((data) => setBookings(data))
            .catch((err) => console.error(err));
    }, [navigate]);

   // ―――― SweetAlert2‑powered cancel handler ――――
const handleCancel = async (id) => {
  // 1️⃣ Ask for the reason ----------------------------------------------------
  const { value: reasonKey, isDismissed } = await Swal.fire({
    title: 'Why do you want to cancel this booking?',
    input: 'select',
    inputOptions: {
      booked: 'Booked by mistake',
      price: 'Price is too high',
      otherService: 'Found another service',
      schedule: 'Change in schedule',
      custom: 'My reason is not listed here'
    },
    inputPlaceholder: 'Select a reason',
    confirmButtonText: 'Continue',
    showCancelButton: true,
  });

  if (isDismissed || !reasonKey) return; // user clicked ✖ or pressed Esc

  // 2️⃣ If “custom”, collect the custom reason -------------------------------
  let finalReason = reasonKey;
  if (reasonKey === 'custom') {
    const { value: customReason, isDismissed: customDismissed } = await Swal.fire({
      title: 'Please enter your reason',
      input: 'text',
      inputPlaceholder: 'Type your reason here',
      inputValidator: (val) => (!val || !val.trim()) && 'Reason is required',
      showCancelButton: true,
    });
    if (customDismissed || !customReason) return; // user bailed out
    finalReason = customReason.trim();
  }

  // 3️⃣ Make the request ------------------------------------------------------
  try {
    const res = await fetch(`http://localhost:8080/service-requests/${id}/cancel`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ remarks: finalReason }),
    });

    if (res.ok) {
      // Update local state
      setBookings((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, status: 'CANCELLED', remarks: finalReason } : b
        )
      );

      // Success toast
      Swal.fire({ icon: 'success', title: 'Cancelled!', text: 'Your booking was cancelled.' });
    } else {
      Swal.fire({ icon: 'error', title: 'Failed', text: 'Could not cancel booking.' });
    }
  } catch (err) {
    console.error(err);
    Swal.fire({ icon: 'error', title: 'Error', text: 'Something went wrong.' });
  }
};

    return (
        <div className="bg-cyan-100">
            <div className="max-w-5xl mx-auto px-4 py-6">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">My Orders</h2>

                {bookings.length === 0 ? (
                    <div className="text-center text-gray-600 text-lg">You have no bookings yet.</div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map((booking, idx) => (
                            <div
                                key={idx}
                                className="border rounded-lg shadow-sm hover:shadow-md transition bg-white"
                            >
                                {/* Header */}
                                <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                                    <div>
                                        <span className="text-sm text-gray-500">ORDER ID: #{booking.id}</span>
                                    </div>
                                    <div className={`text-md mr-20 font-medium ${booking.status === "CANCELLED" ? "text-red-500" : "text-green-500"}`}> ORDER STATUS:- {booking.status}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col md:flex-row gap-4 p-4">
                                    {/* Service Icon */}
                                    <div className="flex-shrink-0 w-full md:w-32 h-32 bg-gray-100 rounded overflow-hidden flex items-center justify-center text-gray-400">
                                        <i className="fas fa-tools text-4xl"></i>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 space-y-1 text-sm text-gray-700">
                                        <h3 className="text-lg font-semibold text-gray-800">{booking.service?.name}</h3>
                                        <p><strong>Category:</strong> {booking.service?.category}</p>
                                        <p><strong>Description:</strong> {booking.service?.description}</p>
                                        <p><strong>Base Price:</strong> ₹{booking.service?.basePrice}</p>
                                        <p><strong>Preferred Date:</strong> {booking.preferredDate?.slice(0, 10)}</p>
                                        <p><strong>Time Slot:</strong> {booking.timeslot}</p>
                                    </div>

                                    {/* Right side */}
                                    <div className="md:w-1/3 flex flex-col justify-between text-sm">
                                        <div>
                                            <p><strong>Address:</strong> {booking.address}</p>
                                            <p><strong>Contact:</strong> {booking.contactNumber}</p>
                                            <p><strong>Remarks:</strong> {booking.remarks || "N/A"}</p>
                                            <p><strong>Payment Mode:</strong> {booking.paymentMode || "N/A"}</p>
                                        </div>
                                        <div className="mt-4 flex gap-2">
                                           
                                            {booking.status !== "CANCELLED" && (
                                                <button
                                                    className="border border-red-600 text-red-600 px-3 py-1 rounded hover:bg-red-50 transition text-sm"
                                                    onClick={() => handleCancel(booking.id)}
                                                >
                                                    Cancel
                                                </button>
                                            )}

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyBookings;
