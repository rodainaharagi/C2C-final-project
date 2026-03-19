import { useState } from "react";
import Footer1 from "../components/footer1";
import Nav from "../components/navbar";

function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const newErrors = {};

    if (fullName === "") {
      newErrors.fullName = "Please enter your name";
    }

    if (email === "") {
      newErrors.email = "Please enter your email";
    }

    if (message === "") {
      newErrors.message = "Please enter a message";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <h2 style={{ color: "#16439c" }}>Message Sent!</h2>
        <p>We will get back to you soon.</p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setMessage("");
            setErrors({});
          }}
          style={{
            backgroundColor: "#16439c",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            cursor: "pointer",
            marginTop: 16,
          }}
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#f4f6fb", minHeight: "100vh", fontFamily: "sans-serif" }}>

        <Nav />

      {/* Header */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "30px 24px 20px" }}>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#111" }}>
          Let's build something great.
        </h1>
        <p style={{ fontSize: 16, color: "#6b7280", marginTop: 10 }}>
          We're here to help. Reach out and we'll get back to you within 24 hours.
        </p>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px 40px",
          display: "flex",
          gap:30,
          flexWrap: "wrap",
          
        }}
      >

        {/* Form */}
        <div
          style={{
            flex: "1 1 400px",
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 32,
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          }}
        >
          {/* Full Name */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Full Name</label>
            <input
              type="text"
              placeholder="Omar Rashad"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: errors.fullName ? "1.5px solid red" : "1.5px solid #ccc",
                borderRadius: 8,
                fontSize: 14,
                boxSizing: "border-box",
              }}
            />
            {errors.fullName && (
              <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Email Address</label>
            <input
              type="text"
              placeholder="Omar@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: errors.email ? "1.5px solid red" : "1.5px solid #ccc",
                borderRadius: 8,
                fontSize: 14,
                boxSizing: "border-box",
              }}
            />
            {errors.email && (
              <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.email}</p>
            )}
          </div>

          {/* Subject */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: "1.5px solid #ccc",
                borderRadius: 8,
                fontSize: 14,
                boxSizing: "border-box",
              }}
            >
              <option>General Inquiry</option>
              <option>Project Request</option>
              <option>Support</option>
              <option>Partnership</option>
            </select>
          </div>

          {/* Message */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: 600 }}>Message</label>
            <textarea
              placeholder="Tell us more about your plans..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: errors.message ? "1.5px solid red" : "1.5px solid #ccc",
                borderRadius: 8,
                fontSize: 14,
                boxSizing: "border-box",
                resize: "vertical",
              }}
            />
            {errors.message && (
              <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              backgroundColor: "#16439c",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              height: 46,
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </div>

        {/* Right Side */}
        <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Email + Call side by side */}
          <div style={{ display: "flex", gap: 12 }}>

            {/* Email Card */}
            <div style={{ flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: "18px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
              <p style={{ fontSize: 20, marginBottom: 8 }}>✉️</p>
              <p style={{ fontWeight: 700, marginBottom: 4, fontSize: 14 }}>Email us</p>
              <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 8 }}>Our team is here to help.</p>
              <a href="mailto:hello@nexusflow.com" style={{ color: "#16439c", fontSize: 13 }}>
                hello@nexusflow.com
              </a>
            </div>

            {/* Call Card */}
            <div style={{ flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: "18px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
              <p style={{ fontSize: 20, marginBottom: 8 }}>📞</p>
              <p style={{ fontWeight: 700, marginBottom: 4, fontSize: 14 }}>Call us</p>
              <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 8 }}>Mon-Fri from 8am to 5pm.</p>
              <a href="tel:+201050781997" style={{ color: "#16439c", fontSize: 13 }}>
                +201050781997
              </a>
            </div>

          </div>

          {/* Address + Map */}
          <div style={{ backgroundColor: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <p style={{ fontSize: 20, marginBottom: 8 }}>📍</p>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>Headquarters</p>
            <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 12 }}>
              Abu El-Feda ST, Zamalek, Cairo, EGY
            </p>

            {/* Google Maps iframe - BIS Zamalek */}
            <iframe
              title="BIS Zamalek Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.5!2d31.2183!3d30.0631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584073b4f24d5b%3A0x1234abcd!2sAbu%20El-Feda%20St%2C%20Zamalek%2C%20Cairo!5e0!3m2!1sen!2seg!4v1"
              width="100%"
              height="200"
              style={{ borderRadius: 8, border: "none" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Social Media */}
          <div style={{ backgroundColor: "#fff", borderRadius: 12, padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <p style={{ fontWeight: 700, marginBottom: 14, fontSize: 13, color: "#888", textTransform: "uppercase", letterSpacing: 1 }}>
              Connect With Us
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>

              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#1877f2", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>
                  f
                </div>
              </a>

              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18 }}>
                  📷
                </div>
              </a>

              {/* Twitter/X */}
              <a href="https://x.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
                  𝕏
                </div>
              </a>

              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#0077b5", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>
                  in
                </div>
              </a>

              {/* YouTube */}
              <a href="https://youtube.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#ff0000", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
                  ▶
                </div>
              </a>

              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: "#010101", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 12 }}>
                  TT
                </div>
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
     
      <Footer1 />

    </div>
  );
}

export default Contact;