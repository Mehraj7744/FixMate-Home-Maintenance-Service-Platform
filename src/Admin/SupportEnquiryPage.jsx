import React, { useEffect, useState } from "react";

function SupportEnquiry() {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:8080/contact")
            .then((res) => res.json())
            .then((data) =>
                setEnquiries(
                    (Array.isArray(data) ? data : [data]).map((enquiry) => ({
                        ...enquiry,
                        status: enquiry.status || "pending",
                    }))
                )
            )
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div style={{ maxWidth: 800, margin: "40px auto", padding: 24 }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: "#222", marginBottom: 24 }}>
                Support Enquiries
            </h2>
            {loading ? (
                <div style={{ color: "#888", textAlign: "center", padding: 40 }}>
                    Loading...
                </div>
            ) : enquiries.length === 0 ? (
                <div style={{ color: "#888", textAlign: "center", padding: 40 }}>
                    No enquiries found.
                </div>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
                    <thead>
                        <tr>
                            <th style={{ borderBottom: "2px solid #eee", padding: 12, textAlign: "left" }}>Name</th>
                            <th style={{ borderBottom: "2px solid #eee", padding: 12, textAlign: "left" }}>Email</th>
                            <th style={{ borderBottom: "2px solid #eee", padding: 12, textAlign: "left" }}>Message</th>
                            <th style={{ borderBottom: "2px solid #eee", padding: 12, textAlign: "left" }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {enquiries.map((enquiry, idx) => (
                            <tr key={enquiry.id || idx} style={{ background: idx % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                                <td style={{ padding: 12 }}>{enquiry.name}</td>
                               <td style={{ padding: 12 }}>
    <a href={`mailto:${enquiry.email}`} style={{ color: "#1976d2", textDecoration: "underline" }}>
        {enquiry.email}
    </a>
</td>

                                <td style={{ padding: 12 }}>{enquiry.message}</td>
                                <td style={{ padding: 12 }}>{enquiry.status }</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default SupportEnquiry;
