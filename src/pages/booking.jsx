import { useState } from "react";
import Footer1 from "../components/footer1";

function Booking() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [specialRequests, setSpecialRequests] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const newErrors = {};

    if (firstName === "") {
      newErrors.firstName = "Please enter your first name";
    }

    if (lastName === "") {
      newErrors.lastName = "Please enter your last name";
    }

    if (email === "") {
      newErrors.email = "Please enter your email";
    }

    if (phone === "") {
      newErrors.phone = "Please enter your phone number";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", marginTop: 100, fontFamily: "sans-serif" }}>
        <h2 style={{ color: "#16439c" }}>Booking Confirmed! 🎉</h2>
        <p style={{ color: "#6b7280" }}>Your reservation has been placed successfully.</p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFirstName("");
            setLastName("");
            setEmail("");
            setPhone("");
            setSpecialRequests("");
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
          Book Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#f4f6fb", minHeight: "100vh", fontFamily: "sans-serif" }}>

      {/* Header */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "30px 24px 20px" }}>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>
          Search Results / Grand Plaza Hotel /
          <span style={{ color: "#16439c", fontWeight: 600 }}> Secure Checkout</span>
        </p>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#111" }}>
          Review and Confirm Your Booking
        </h1>
        <p style={{ fontSize: 15, color: "#6b7280", marginTop: 8 }}>
          Almost there! Just a few details to finalize your stay.
        </p>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px 40px",
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >

        {/* Left Side - Forms */}
        <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Guest Information */}
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 28,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 20 }}>
              👤 Guest Information
            </h3>

            {/* First + Last Name */}
            <div style={{ display: "flex", gap: 14, marginBottom: 18 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 14 }}>
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Omar"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: errors.firstName ? "1.5px solid red" : "1.5px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                    boxSizing: "border-box",
                  }}
                />
                {errors.firstName && (
                  <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.firstName}</p>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 14 }}>
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Rashad"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: errors.lastName ? "1.5px solid red" : "1.5px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                    boxSizing: "border-box",
                  }}
                />
                {errors.lastName && (
                  <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 14 }}>
                Email Address
              </label>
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
              <p style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
                Booking confirmation will be sent here.
              </p>
            </div>

            {/* Phone + Guests */}
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 14 }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="(+20)000-0000-0"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: errors.phone ? "1.5px solid red" : "1.5px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                    boxSizing: "border-box",
                  }}
                />
                {errors.phone && (
                  <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{errors.phone}</p>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 14 }}>
                  Number of Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1.5px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                    boxSizing: "border-box",
                  }}
                >
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults + 1 Child</option>
                  <option>2 Adults + 2 Children</option>
                </select>
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 28,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 8 }}>
              ☰ Special Requests
            </h3>
            <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 14 }}>
              Special requests are subject to availability and cannot be guaranteed. Fees may apply.
            </p>
            <textarea
              placeholder="e.g. Early check-in, dietary requirements, high floor preference..."
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              rows={5}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: "1.5px solid #ccc",
                borderRadius: 8,
                fontSize: 14,
                boxSizing: "border-box",
                resize: "vertical",
              }}
            />
          </div>

          {/* Notice */}
          <div
            style={{
              backgroundColor: "#eff6ff",
              borderRadius: 12,
              padding: "16px 20px",
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 18, marginTop: 2 }}>ℹ️</span>
            <p style={{ fontSize: 13, color: "#374151" }}>
              You will be charged in full today. Free cancellation is available until 24 hours before your check-in date.
            </p>
          </div>

        </div>

        {/* Right Side - Summary */}
        <div style={{ flex: "0 1 320px", display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Hotel Card */}
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            }}
          >
            {/* Hotel Image placeholder */}
            <img
  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
  alt="Grand Plaza Hotel"
  style={{
    width: "100%",
    height: 160,
    objectFit: "cover",
  }}
/>


            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 4 }}>
                Grand Plaza Hotel & Spa
              </h3>
              <p style={{ fontSize: 13, color: "#f59e0b", marginBottom: 16 }}>
                ⭐⭐⭐⭐⭐ <span style={{ color: "#6b7280" }}>(4,821 reviews)</span>
              </p>

              {/* Room Type */}
              <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                Room Type
              </p>
              <p style={{ fontSize: 14, color: "#111", marginBottom: 16 }}>
                🛏 Deluxe King Suite - Ocean View
              </p>

              {/* Check in / out */}
              <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                    Check-in
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Oct 24, 2024</p>
                  <p style={{ fontSize: 12, color: "#6b7280" }}>from 3:00 PM</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                    Check-out
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Oct 28, 2024</p>
                  <p style={{ fontSize: 12, color: "#6b7280" }}>until 11:00 AM</p>
                </div>
              </div>

              {/* Divider */}
              <div style={{ borderTop: "1px solid #e5e7eb", marginBottom: 16 }} />

              {/* Price breakdown */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <p style={{ fontSize: 14, color: "#6b7280" }}>4 nights stay</p>
                <p style={{ fontSize: 14, color: "#111" }}>$1,200.00</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <p style={{ fontSize: 14, color: "#6b7280" }}>Taxes and fees</p>
                <p style={{ fontSize: 14, color: "#111" }}>$145.50</p>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>Total Price</p>
                <p style={{ fontSize: 22, fontWeight: 800, color: "#16439c" }}>$1,345.50</p>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleSubmit}
                style={{
                  width: "100%",
                  backgroundColor: "#16439c",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  height: 48,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                🔒 Confirm Booking
              </button>

              <p style={{ fontSize: 12, color: "#6b7280", textAlign: "center", marginTop: 10 }}>
                Secure encrypted payment processing
              </p>
            </div>
          </div>

          {/* Guarantees */}
          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <span style={{ fontSize: 20 }}>🛡️</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 2 }}>Best Price Guarantee</p>
                <p style={{ fontSize: 13, color: "#6b7280" }}>Found it cheaper? We'll match it.</p>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <span style={{ fontSize: 20 }}>✅</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 2 }}>Instant Confirmation</p>
                <p style={{ fontSize: 13, color: "#6b7280" }}>No waiting, your room is held.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
    

      <Footer1 />


    </div>
  );
}

export default Booking;