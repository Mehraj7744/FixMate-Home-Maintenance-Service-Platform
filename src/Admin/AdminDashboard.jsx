// pages/AdminDashboard.jsx (or wherever you keep your main dashboard component)
import React, { useEffect, useState } from 'react';
import Sidebar from '../AdminNavbar'; // Assuming AdminNavbar is your sidebar component
import StatCard from './StatCard';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { useNavigate } from 'react-router-dom';






// Import the new StatCard component

const AdminDashboard = () => {

   const navigate = useNavigate();

    useEffect(() => {
      

        if (sessionStorage.username && sessionStorage.role === 'ADMIN') {
            console.log("Access granted.");
        } else {
            navigate("/");
        }
    }, [navigate]);



    const [stats, setStats] = useState({
        userCount: 0,
        technicianCount: 0,
        totalServices: 0,
        pendingRequest: 0,
        supportCount: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch('http://localhost:8080/admin/stats')
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                setStats({
                    userCount: data.userCount || 0,
                    technicianCount: data.technicianCount || 0,
                    totalServices: data.totalServices || 0,
                    totalServiceRequest: data.totalServiceRequest || 0,
                    supportCount: data.supportCount || 0,
                });
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch admin stats:", err);
                setError("Failed to load dashboard statistics.");
                setLoading(false);
            });
    }, []);

    const [statusSummary, setStatusSummary] = useState({});

    useEffect(() => {
        fetch("http://localhost:8080/admin/service-status-summary")
            .then(res => res.json())
            .then(data => {
                setStatusSummary(data);
            })
            .catch(err => {
                console.error("Failed to fetch status summary", err);
            });
    }, []);



    const dynamicData = [
        { name: "Pending", value: statusSummary.PENDING || 0 },
        { name: "Confirmed", value: statusSummary.CONFIRMED || 0 },
        { name: "Cancelled", value: statusSummary.CANCELLED || 0 },
        { name: "Completed", value: statusSummary.COMPLETED || 0 },
        { name: "Rejected", value: statusSummary.REJECTED || 0 },
    ];

    const COLORS = [
        "#FFBB28", // Pending (Yellow/Amber)
        "#00C49F", // Confirmed (Teal)
        "#FF8042", // Cancelled (Orange)
        "#0088FE", // Completed (Blue)
        "#D7263D", // Rejected (Red)
    ];



    return (
        <div className="flex h-screen bg-zinc-600"> {/* Changed bg-cyan-100 to bg-gray-100 for a softer look */}


            <div className="flex-1 p-6 overflow-y-auto">

                {loading && (
                    <div className="text-center text-gray-600 text-lg">Loading statistics...</div>
                )}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <strong className="font-bold">Error!</strong>
                        <span className="block sm:inline"> {error}</span>
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-6">
                        <StatCard
                            title="Total Users"
                            value={stats.userCount}
                            iconClass="fas fa-users"
                            bgColor="bg-blue-50"
                            textColor="text-blue-600"
                        />
                        <StatCard
                            title="Total Technicians"
                            value={stats.technicianCount}
                            iconClass="fas fa-hard-hat"
                            bgColor="bg-green-50"
                            textColor="text-green-600"
                        />
                        <StatCard
                            title="Total Services"
                            value={stats.totalServices}
                            iconClass="fas fa-tools"
                            bgColor="bg-purple-50"
                            textColor="text-purple-600"
                        />
                        <StatCard
                            title="Total Service Requests"
                            value={stats.totalServiceRequest}
                            iconClass="fas fa-hourglass-half"
                            bgColor="bg-yellow-50"
                            textColor="text-yellow-600"
                        />
                        <StatCard
                            title="Support Enquiries"
                            value={stats.supportCount}
                            iconClass="fas fa-headset"
                            bgColor="bg-red-50"
                            textColor="text-red-600"
                        />
                    </div>
                )}

                {/* You can add more sections here, e.g., recent activities, charts, etc. */}
                <div className="mt-10 p-6 bg-white shadow-md rounded-xl mx-6">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                        Service Request Status Summary
                    </h2>
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
                        <div className="w-full lg:w-1/2 h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={dynamicData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                        label={({ name, percent }) =>
                                            `${name}: ${(percent * 100).toFixed(0)}%`
                                        }
                                    >
                                        {dynamicData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Optional: Display raw counts beside pie */}
                        <div className="w-full lg:w-1/2">
                            <ul className="space-y-3 text-sm text-gray-600">
                                {dynamicData.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <span
                                            className="inline-block w-4 h-4 rounded-full"
                                            style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                        ></span>
                                        <span className="font-medium">{item.name}:</span>
                                        <span className="ml-auto text-gray-800 font-semibold">
                                            {item.value}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default AdminDashboard;
