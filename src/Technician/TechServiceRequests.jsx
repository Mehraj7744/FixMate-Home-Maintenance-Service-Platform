import React, { useEffect, useState } from "react";

export default function TechServiceRequests() {
  const [requests, setRequests]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [error,    setError]      = useState(null);

  // 📨 1️⃣ Pull the tech email from wherever you store it
  const techEmail = sessionStorage.getItem("username"); // or "email"

  useEffect(() => {
    if (!techEmail) {
      setError("Technician email not found in session.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    fetch(
      `http://localhost:8080/service-requests/getservicebytechnicianemail?email=${encodeURIComponent(
        techEmail
      )}`,
      { signal: controller.signal }
    )
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => setRequests(Array.isArray(data) ? data : [data]))
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => setLoading(false));

    // cleanup on unmount
    return () => controller.abort();
  }, [techEmail]);

  if (loading) return <p className="p-4">Loading service requests…</p>;
  if (error)   return <p className="p-4 text-red-600">Error: {error}</p>;
  if (!requests.length)
    return <p className="p-4">No service requests assigned so far.</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">My Service Requests</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2 border">#</th>
              <th className="p-2 border">Customer</th>
              <th className="p-2 border">Service</th>
              <th className="p-2 border">Address</th>
              <th className="p-2 border">Pref. Date</th>
              <th className="p-2 border">Contact</th>
              <th className="p-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="odd:bg-white even:bg-gray-50">
                <td className="p-2 border">{req.id}</td>
                <td className="p-2 border">
                  {req.user.firstName} {req.user.lastName}
                </td>
                <td className="p-2 border">{req.service.name}</td>
                <td className="p-2 border">{req.address}</td>
                <td className="p-2 border">{req.preferredDate}</td>
                <td className="p-2 border">{req.contactNumber}</td>
                <td className="p-2 border">{req.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
