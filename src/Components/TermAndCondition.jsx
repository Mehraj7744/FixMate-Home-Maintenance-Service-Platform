import React from "react";

const containerStyle = {
    maxWidth: 800,
    margin: "40px auto",
    padding: "32px 32px 40px 32px",
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif",
    color: "#222",
    lineHeight: 1.7,
};

const headingStyle = {
    fontSize: 36,
    fontWeight: 700,
    marginBottom: 16,
    color: "#1a73e8",
    letterSpacing: "-1px",
};

const sectionHeadingStyle = {
    fontSize: 22,
    fontWeight: 600,
    margin: "32px 0 12px 0",
    color: "#333",
};

const listStyle = {
    paddingLeft: 24,
    marginBottom: 12,
};

const paragraphStyle = {
    marginBottom: 16,
};

const dividerStyle = {
    border: "none",
    borderTop: "1px solid #e0e0e0",
    margin: "28px 0",
};

function TermsAndCondition() {
    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>Terms and Conditions</h1>
            <p style={paragraphStyle}>
                Welcome to <b>FixMate</b>! Please read these terms and conditions carefully before using our website.
            </p>
            <hr style={dividerStyle} />
            <h2 style={sectionHeadingStyle}>1. Acceptance of Terms</h2>
            <p style={paragraphStyle}>
                By accessing or using FixMate, you agree to be bound by these terms. If you do not agree, please do not use our service.
            </p>
            <h2 style={sectionHeadingStyle}>2. Use of the Service</h2>
            <ul style={listStyle}>
                <li>You must be at least 18 years old to use this site.</li>
                <li>You agree not to misuse the service or help anyone else do so.</li>
            </ul>
            <h2 style={sectionHeadingStyle}>3. Intellectual Property</h2>
            <p style={paragraphStyle}>
                All content on this site is the property of FixMate or its licensors. You may not copy, reproduce, or distribute any content without permission.
            </p>
            <h2 style={sectionHeadingStyle}>4. Limitation of Liability</h2>
            <p style={paragraphStyle}>
                FixMate is not liable for any damages arising from your use of the site.
            </p>
            <h2 style={sectionHeadingStyle}>5. Changes to Terms</h2>
            <p style={paragraphStyle}>
                We may update these terms at any time. Continued use of the site means you accept the new terms.
            </p>
            <h2 style={sectionHeadingStyle}>6. User Accounts</h2>
            <p style={paragraphStyle}>
                You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
            </p>
            <h2 style={sectionHeadingStyle}>7. Prohibited Activities</h2>
            <ul style={listStyle}>
                <li>Posting false, misleading, or inappropriate content.</li>
                <li>Attempting to gain unauthorized access to other accounts or systems.</li>
                <li>Engaging in any activity that disrupts or interferes with the service.</li>
            </ul>
            <h2 style={sectionHeadingStyle}>8. Termination</h2>
            <p style={paragraphStyle}>
                We reserve the right to suspend or terminate your access to the service at our discretion, without notice, for conduct that we believe violates these terms or is harmful to other users.
            </p>
            <h2 style={sectionHeadingStyle}>9. Third-Party Links</h2>
            <p style={paragraphStyle}>
                Our website may contain links to third-party sites. We are not responsible for the content or practices of these sites.
            </p>
            <h2 style={sectionHeadingStyle}>10. Governing Law</h2>
            <p style={paragraphStyle}>
                These terms are governed by the laws of your jurisdiction. Any disputes arising from these terms will be resolved in the appropriate courts.
            </p>
            <h2 style={sectionHeadingStyle}>11. Contact Us</h2>
            <p style={paragraphStyle}>
                If you have any questions about these terms, please contact us at{" "}
                <a href="mailto:support@fixmate.com" style={{ color: "#1a73e8", textDecoration: "underline" }}>
                    support@fixmate.com
                </a>.
            </p>
        </div>
    );
}

export default TermsAndCondition;