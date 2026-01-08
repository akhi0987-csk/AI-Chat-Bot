import React, { useEffect, useState } from "react";

export default function Contact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const containerStyle = {
    padding: "2.5rem",
    maxWidth: "650px",
    margin: "3rem auto",
    background: "linear-gradient(135deg, #ffffff, #f9f9ff)",
    borderRadius: "20px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(30px)",
    transition: "all 0.6s ease-in-out",
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
    textAlign: "center",
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "1.2rem",
    color: "#2c3e50",
    fontWeight: "600",
  };

  const textStyle = {
    fontSize: "1.2rem",
    color: "#4a4a4a",
    lineHeight: "1.6",
  };

  const emailStyle = {
    color: "#1D4ED8",
    textDecoration: "underline",
    fontWeight: "600",
    fontSize: "1.1rem",
    transition: "color 0.3s",
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Contact Us</h2>
      <p style={textStyle}>
        For any queries or feedback, feel free to reach us at: <br />
        <a href="mailto:akhiladasari422@gmail.com" style={emailStyle}>
        akhiladasari422@gmail.com
        </a>
      </p>
    </div>
  );
}
