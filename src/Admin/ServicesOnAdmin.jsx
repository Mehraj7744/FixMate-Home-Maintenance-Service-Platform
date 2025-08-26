import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from 'sweetalert2';


function ServicesOnAdmin() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        name: "",
        category: "",
        description: "",
        basePrice: "",
        active: true,
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:8080/services/getAllServices");
            setServices(res.data);
        } catch (err) {
           Swal.fire('Error', 'Failed to fetch services.', 'error');

        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
       const result = await Swal.fire({
  title: 'Are you sure?',
  text: 'Do you really want to delete this service?',
  icon: 'warning',
  showCancelButton: true,
  confirmButtonColor: '#d33',
  cancelButtonColor: '#3085d6',
  confirmButtonText: 'Yes, delete it!',
  cancelButtonText: 'Cancel'
});

if (!result.isConfirmed) return;

        try {
            await axios.delete(`http://localhost:8080/servicesdata/${id}`);
            setServices(services.filter((s) => s.id !== id));
           Swal.fire('Success', 'Service Deleted.', 'Success');

        } catch (err) {
           Swal.fire('Error', 'Failed to delete service.(This service can not be deleted)', 'error');

        }
    };

    const handleEdit = (id) => {
        const selected = services.find((s) => s.id === id);
        if (selected) {
            setFormData({ ...selected });
            setShowForm(true);
        }
    };

    const handleAddNew = () => {
        setFormData({
            id: null,
            name: "",
            category: "",
            description: "",
            basePrice: "",
            active: true,
        });
        setShowForm(true);
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            if (formData.id) {
                // Update service
                await axios.put(`http://localhost:8080/servicesdata/${formData.id}`, formData);
               
                  Swal.fire('Success', 'Service updated successfully.', 'success');
            } else {
                // Add new service
                await axios.post("http://localhost:8080/servicesdata", formData);
               Swal.fire('Success', 'Service added successfully.', 'success');

            }
            setShowForm(false);
            fetchServices();
        } catch (err) {
           Swal.fire('Failed', 'Failed to save service.', 'error');

        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-lg font-semibold text-gray-600">Loading...</div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Services</h2>
                <button
                    onClick={handleAddNew}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
                >
                    Add New Service
                </button>
            </div>

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-gray-800/70 bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl">
                        <h3 className="text-xl font-semibold mb-4">
                            {formData.id ? "Edit Service" : "Add New Service"}
                        </h3>
                        <form onSubmit={handleFormSubmit}>
                            <div className="mb-3">
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    className="w-full border px-3 py-2 rounded"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="block text-sm font-medium text-gray-700">Category</label>
                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleFormChange}
                                    className="w-full border px-3 py-2 rounded"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleFormChange}
                                    className="w-full border px-3 py-2 rounded"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="block text-sm font-medium text-gray-700">Base Price</label>
                                <input
                                    type="number"
                                    name="basePrice"
                                    value={formData.basePrice}
                                    onChange={handleFormChange}
                                    className="w-full border px-3 py-2 rounded"
                                    required
                                />
                            </div>
                            <div className="mb-3 flex items-center">
                                <input
                                    type="checkbox"
                                    name="active"
                                    checked={formData.active}
                                    onChange={handleFormChange}
                                    className="mr-2"
                                />
                                <label className="text-sm font-medium text-gray-700">Active</label>
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                                >
                                    {formData.id ? "Update" : "Create"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto rounded shadow">
                <table className="min-w-full bg-white">
                    <thead>
                        <tr className="bg-gray-100 text-gray-700">
                            <th className="py-3 px-4 text-left">ID</th>
                            <th className="py-3 px-4 text-left">Name</th>
                            <th className="py-3 px-4 text-left">Category</th>
                            <th className="py-3 px-4 text-left">Description</th>
                            <th className="py-3 px-4 text-left">Base Price</th>
                            <th className="py-3 px-4 text-left">Active</th>
                            <th className="py-3 px-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((service, idx) => (
                            <tr key={service.id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                <td className="py-2 px-4">{service.id}</td>
                                <td className="py-2 px-4">{service.name}</td>
                                <td className="py-2 px-4">{service.category}</td>
                                <td className="py-2 px-4">{service.description}</td>
                                <td className="py-2 px-4">{service.basePrice}</td>
                                <td className="py-2 px-4">
                                    <span
                                        className={`px-2 py-1 rounded text-xs font-semibold ${
                                            service.active
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                    >
                                        {service.active ? "Yes" : "No"}
                                    </span>
                                </td>
                                <td className="py-2 px-4">
                                    <button
                                        onClick={() => handleEdit(service.id)}
                                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(service.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {services.length === 0 && (
                            <tr>
                                <td colSpan={7} className="text-center py-6 text-gray-500">
                                    No services found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ServicesOnAdmin;
