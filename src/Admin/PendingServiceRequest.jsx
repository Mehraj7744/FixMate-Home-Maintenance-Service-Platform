import React, { useEffect, useState } from "react";
import * as XLSX from 'xlsx';
import axios from 'axios';
import Swal from 'sweetalert2';


function PendingServiceRequest() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortKey, setSortKey] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");
    const [technicians, setTechnicians] = useState([]);
    const [selectedTechnicians, setSelectedTechnicians] = useState({});
    const [remarks, setRemarks] = useState({});


    const itemsPerPage = 6;

    useEffect(() => {
        fetch("http://localhost:8080/service-requests/getallservicerequest")
            .then((res) => res.json())
            .then((data) => {
                setRequests(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        axios.get("http://localhost:8080/techniciansd")
            .then((response) => {
                if (response.data._embedded && Array.isArray(response.data._embedded.technicians)) {
                    setTechnicians(response.data._embedded.technicians);
                } else {
                    console.error("Unexpected technician structure:", response.data);
                }
            })
            .catch((error) => {
                console.error("Error fetching technicians:", error);
            });
    }, []);

    const handleExport = () => {
        const ws = XLSX.utils.json_to_sheet(requests);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Service Requests");
        Swal.fire({ icon: 'success', title: 'Export Complete', text: 'Users exported to CSV successfully.' });

        XLSX.writeFile(wb, "ServiceRequests.xlsx");

    };


    const handleAssignment = (requestId) => {
        const technicianId = selectedTechnicians[requestId];
        if (!technicianId) {
            Swal.fire('Technician Required', 'Please select a technician.', 'warning');
            return;
        }
        const remark = remarks[requestId];

        axios.post("http://localhost:8080/service-requests/assign", {
            serviceRequestId: requestId,
            technicianId: technicianId,
            remark: remark,
        })
            .then((response) => {
                Swal.fire('Success', 'Technician assigned!', 'success');

                setRequests((prev) =>
                    prev.map((req) =>
                        req.id === requestId
                            ? { ...req, assignedTechnician: response.data.assignedTechnician, status: response.data.status }
                            : req
                    )
                );
            })
            .catch((err) => {
                console.error("Error assigning technician", err);
                Swal.fire('Assignment Failed', 'Assignment failed.', 'error');

            });
    };


    const handleRejection = (requestId) => {
        const remark = remarks[requestId];
        axios.post("http://localhost:8080/service-requests/reject", {
            serviceRequestId: requestId,
            remark: remark || "Rejected by admin",
        })
            .then((response) => {
                alert("Service rejected!");
                setRequests((prev) =>
                    prev.map((req) =>
                        req.id === requestId
                            ? { ...req, status: "CANCELLED", remarks: response.data.remarks }
                            : req
                    )
                );
            })
            .catch((err) => {
                console.error("Error rejecting technician", err);
                Swal.fire('Rejection Failed', 'Rejection failed.', 'error');


            });
    };



    const filteredRequests = requests.filter((req) =>
        `${req.user.firstName} ${req.user.lastName} ${req.user.email}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const sortedRequests = [...filteredRequests].sort((a, b) => {
        if (!sortKey) return 0;
        const valA = a[sortKey] ?? "";
        const valB = b[sortKey] ?? "";
        return sortOrder === "asc" ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
    });

    const totalPages = Math.ceil(sortedRequests.length / itemsPerPage);
    const paginatedRequests = sortedRequests.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const changeSort = (key) => {
        if (sortKey === key) {
            setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortKey(key);
            setSortOrder("asc");
        }
    };

    if (loading) return <div className="text-center py-6">Loading...</div>;

    return (
        <div className="p-3 bg-gray-50 rounded-lg shadow-md">
            <div className="flex justify-between">
                <h2 className="text-2xl font-bold mb-4">All Service Requests</h2>

                <input
                    type="text"
                    placeholder="Search by name or email"
                    className="mb-4 px-3 py-2 border bg-grey-100 border-gray-600 rounded-md w-full md:w-1/2"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                />

                <button
                    onClick={handleExport}
                    className="mb-4 bg-green-500 hover:bg-green-600 m-6 text-white px-4 py-2 rounded"
                >
                    Export to Excel
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full border text-sm text-left border-gray-300">
                    <thead className="bg-gray-100">
                        <tr>
                            {[
                                { label: "ID", key: "id" },
                                { label: "User", key: null },
                                { label: "Service", key: null },
                                { label: "Category", key: null },
                                { label: "Address", key: "address" },
                                { label: "Contact", key: "contactNumber" },
                                { label: "Preferred Date", key: "preferredDate" },
                                { label: "Timeslot", key: "timeslot" },
                                { label: "Status", key: "status" },
                                { label: "Remarks", key: "remarks" },
                                { label: "Request Time", key: "requestTime" },
                                { label: "Technician", key: null },
                                { label: "Assigned", key: null }
                            ].map((col, idx) => (
                                <th
                                    key={idx}
                                    onClick={() => col.key && changeSort(col.key)}
                                    className={`px-4 py-2 border font-semibold ${col.key
                                        ? "cursor-pointer hover:bg-gray-200"
                                        : "bg-gray-50"
                                        } ${sortKey === col.key ? "bg-gray-200" : ""
                                        }`}
                                >
                                    {col.label}
                                    {sortKey === col.key && (
                                        <span>{sortOrder === "asc" ? " 🔼" : " 🔽"}</span>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedRequests.map((req) => (
                            <tr
                                key={req.id}
                                className="hover:bg-gray-50 transition-all duration-150"
                            >
                                <td className="px-4 py-2">{req.id}</td>
                                <td className="px-4 py-2">
                                    <div className="font-medium">{req.user.firstName} {req.user.lastName}</div>
                                    <div className="text-xs text-gray-500">{req.user.email}</div>
                                </td>
                                <td className="px-4 py-2">{req.service.name}</td>
                                <td className="px-4 py-2">{req.service.category}</td>
                                <td className="px-4 py-2">{req.address}</td>
                                <td className="px-4 py-2">{req.contactNumber}</td>
                                <td className="px-4 py-2">
                                    {new Date(req.preferredDate).toLocaleDateString()}
                                </td>
                                <td className="px-4 py-2">{req.timeslot}</td>
                                <td className="px-4 py-2">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold
            ${req.status === "CONFIRMED"
                                            ? "bg-green-100 text-green-800"
                                            : req.status === "CANCELLED"
                                                ? "bg-red-100 text-red-800"
                                                : "bg-yellow-100 text-yellow-800"
                                        }
          `}>
                                        {req.status}
                                    </span>
                                </td>
                                <td className="px-4 py-2">{req.remarks || "—"}</td>
                                <td className="px-4 py-2">
                                    {new Date(req.requestTime).toLocaleString()}
                                </td>

                                <td className="px-4 py-2">
                                    {req.status === "PENDING" ? (
                                        <>
                                            <select
                                                value={selectedTechnicians[req.id] || ""}
                                                onChange={(e) =>
                                                    setSelectedTechnicians((prev) => ({
                                                        ...prev,
                                                        [req.id]: e.target.value,
                                                    }))
                                                }
                                                className="w-full mb-1 px-2 py-1 border rounded-md"
                                            >
                                                <option value="">Select Technician</option>
                                                {technicians.map((tech) => (
                                                    <option key={tech.technicianId} value={tech.technicianId}>
                                                        {tech.firstName} {tech.lastName} - {tech.serviceType}
                                                    </option>
                                                ))}
                                            </select>

                                            <input
                                                type="text"
                                                placeholder="Enter remark"
                                                value={remarks[req.id] || ""}
                                                onChange={(e) =>
                                                    setRemarks((prev) => ({
                                                        ...prev,
                                                        [req.id]: e.target.value,
                                                    }))
                                                }
                                                className="w-full mb-1 px-2 py-1 border rounded-md"
                                            />

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleAssignment(req.id)}
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded w-full"
                                                >
                                                    Assign
                                                </button>
                                                <button
                                                    onClick={() => handleRejection(req.id)}
                                                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded w-full"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <span className="italic text-gray-400">—</span>
                                    )}
                                </td>

                                <td className="px-4 py-2">
                                    {req.assignedTechnician
                                        ? `${req.assignedTechnician.firstName} ${req.assignedTechnician.lastName}`
                                        : "Not Assigned"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>

            {/* Pagination */}
            <div className="mt-4 flex justify-between items-center">
                <p className="text-sm">Page {currentPage} of {totalPages}</p>
                <div className="space-x-2">
                    <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        disabled={currentPage === 1}
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PendingServiceRequest;
