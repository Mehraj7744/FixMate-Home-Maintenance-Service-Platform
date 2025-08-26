import React, { useEffect, useState } from "react";
import Swal from 'sweetalert2';

function UsersOnAdmin() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    useEffect(() => {
        fetch("http://localhost:8080/admin/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // Filter users by category and search
    const filteredUsers = users.filter((u) => {
        const matchesCategory =
            category === "All" || (u.role && u.role.toLowerCase() === category.toLowerCase());
        const searchLower = search.toLowerCase();
        const matchesSearch =
            u.firstName?.toLowerCase().includes(searchLower) ||
            u.lastName?.toLowerCase().includes(searchLower) ||
            u.email?.toLowerCase().includes(searchLower) ||
            u.city?.toLowerCase().includes(searchLower);
        return matchesCategory && matchesSearch;
    });

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const renderPageNumbers = () => {
        const pageNumbers = [];
        for (let i = 1; i <= totalPages; i++) {
            pageNumbers.push(
                <button
                    key={i}
                    onClick={() => paginate(i)}
                    className={`px-3 py-2 mx-1 border rounded 
                        ${currentPage === i ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"} 
                        transition-colors duration-300`}
                >
                    {i}
                </button>
            );
        }
        return pageNumbers;
    };

    // Excel export handler
    const handleExportExcel = () => {
        // Prepare CSV content
        const header = ["ID", "First Name", "Last Name", "Email", "Phone", "Role", "Reg. Date and Time", "City"];
        const rows = filteredUsers.map(u => [
            u.id,
            u.firstName || "",
            u.lastName || "",
            u.email || "",
            u.phoneNumber || "",
            u.role || "",
            u.createdAt ? new Date(u.createdAt).toLocaleString() : "",
            u.city || ""
        ]);
        const csvContent = [header, ...rows]
            .map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(","))
            .join("\r\n");

        // Create a blob and download
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "users_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
         Swal.fire({ icon: 'success', title: 'Export Complete', text: 'Users exported to CSV successfully.' });
    };

    return (
        <div className="p-8 font-sans">
            <h2 className="mb-4 text-2xl font-semibold">Admin Users</h2>
            <div className="flex gap-4 mb-4">
                <select
                    value={category}
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="p-2 border rounded"
                >
                    <option value="All">All</option>
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                    <option value="Technician">Technician</option>
                </select>
                <input
                    type="text"
                    placeholder="Search by city, first name, last name, email"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="p-2 flex-1 border rounded"
                />
                <select
                    value={itemsPerPage}
                    onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="p-2 border rounded"
                >
                    <option value="5">5 per page</option>
                    <option value="10">10 per page</option>
                    <option value="20">20 per page</option>
                    <option value="50">50 per page</option>
                </select>
                <button
                    onClick={handleExportExcel}
                    className="p-2 px-4 bg-green-600 text-white rounded hover:bg-green-700 transition-colors duration-200"
                >
                    Export Excel
                </button>
            </div>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <>
                    <table className="w-full border-collapse bg-white shadow mb-4">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">ID</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">Name</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">Email</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">Phone</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">Role</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">Reg. Date and Time</th>
                                <th className="px-4 py-2 text-left border-b-2 border-gray-200">City</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.length > 0 ? (
                                currentItems.map((u) => (
                                    <tr key={u.id} className="border-b last:border-b-0">
                                        <td className="px-4 py-2">{u.id}</td>
                                        <td className="px-4 py-2">{u.firstName} {u.lastName}</td>
                                        <td className="px-4 py-2">{u.email}</td>
                                        <td className="px-4 py-2">{u.phoneNumber}</td>
                                        <td className="px-4 py-2">{u.role}</td>
                                        <td className="px-4 py-2">
                                            {new Date(u.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-2">{u.city}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-4 py-2 text-center">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <div className="flex justify-center mt-4">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-2 mx-1 border rounded bg-gray-100 text-gray-800 disabled:opacity-50"
                        >
                            Previous
                        </button>
                        {renderPageNumbers()}
                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-3 py-2 mx-1 border rounded bg-gray-100 text-gray-800 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default UsersOnAdmin;
