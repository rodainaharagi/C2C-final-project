import React from "react";
import Nav from "../components/navbar";
import Footer1 from "../components/footer1";
import { Link } from "react-router-dom";


function About() {
  return (

    <div style={{ backgroundColor: "#f8f9fc", minHeight: "100vh", fontFamily: "sans-serif", margin: 0, padding: 0 }}>
        <Nav />

      <div
        style={{
          backgroundImage: `linear-gradient(rgba(22, 67, 156, 0.7), rgba(22, 67, 156, 0.7)), url(${"https://i.pinimg.com/1200x/30/6c/50/306c50dd5ff272988b6039b6891f1613.jpg"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "400px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
        }}>
        <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 12 }}>Our Legacy of Excellence</h1>
        <p style={{ fontSize: 18, fontWeight: 400 }}>Redefining luxury travel since 1998.</p>
      </div>

      {/* Crafting Experiences Section */}
      <div style={{ display: "flex", gap: 40, maxWidth: 1100, margin: "80px auto", padding: "0 24px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: "1 1 450px" }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: "#111", marginBottom: 24 }}>Crafting Unforgettable Experiences</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.7, marginBottom: 16, fontSize: 15 }}>
            Founded in 1998, StayGo began with a single vision: to create a sanctuary where elegance meets comfort. Over two decades, we have curated a collection of world-class properties that
            serve as home for the modern traveler.
          </p>
          <p style={{ color: "#4b5563", lineHeight: 1.7, fontSize: 15 }}>
            Our journey started in the heart of the Alps and has since expanded to the world's most vibrant cities and serene beaches. Every LuxeStay property reflects our commitment to local culture,
            sustainable luxury, and impeccable service.
          </p>
        </div>
        <div style={{ flex: "1 1 400px" }}>
          <img src={"https://i.pinimg.com/736x/66/3e/2f/663e2fdb6f15659c0d7369a18b4a1beb.jpg"} alt="LuxeStay Entrance" style={{ width: "100%", borderRadius: 12, boxShadow: "0 10px 30px rgba(0,0,0,0.1)", objectFit: "cover", maxHeight: 400 }} />
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ backgroundColor: "#16439c", padding: "60px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 900, margin: "0 auto", flexWrap: "wrap", gap: 30, textAlign: "center", color: "#fff" }}>
          <div style={{ flex: "1 1 150px" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🛏️</div>
            <h3 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 8px 0" }}>45+</h3>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: 0 }}>Hotels Worldwide</p>
          </div>
          <div style={{ flex: "1 1 150px" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>👥</div>
            <h3 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 8px 0" }}>1.2M</h3>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: 0 }}>Happy Guests</p>
          </div>
          <div style={{ flex: "1 1 150px" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🌍</div>
            <h3 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 8px 0" }}>18</h3>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: 0 }}>Countries</p>
          </div>
          <div style={{ flex: "1 1 150px" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🏅</div>
            <h3 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 8px 0" }}>150+</h3>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", margin: 0 }}>Design Awards</p>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div style={{ maxWidth: 1100, margin: "80px auto", padding: "0 24px", display: "flex", gap: 30, flexWrap: "wrap" }}>
        {/* Mission Card */}
        <div style={{ flex: "1 1 400px", backgroundColor: "#fff", padding: 40, borderRadius: 12, border: "1px solid #eaeaea" }}>
          <div
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#eff6ff",
              color: "#1e40af",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
              fontSize: 18,
            }}>
            🎯
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#111", marginBottom: 12 }}>Our Mission</h3>
          <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7 }}>
            To provide unparalleled hospitality experiences through personalized service and meticulous attention to detail. We strive to anticipate our guests' needs before they even arise, ensuring
            every stay is seamless and memorable.
          </p>
        </div>

        {/* Vision Card */}
        <div style={{ flex: "1 1 400px", backgroundColor: "#fff", padding: 40, borderRadius: 12, border: "1px solid #eaeaea" }}>
          <div
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#eff6ff",
              color: "#16439c",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
              fontSize: 18,
            }}>
            👁️
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#111", marginBottom: 12 }}>Our Vision</h3>
          <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.7 }}>
            To be the global benchmark for sustainable luxury and cultural integration in the hospitality industry. We envision a world where luxury travel enhances local communities and protects the
            environment for future generations.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div style={{ backgroundColor: "#f8f9fc", padding: "40px 24px 80px", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: "#111", marginBottom: 12 }}>The Minds Behind StayGo</h2>
        <p style={{ color: "#6b7280", fontSize: 14, maxWidth: 600, margin: "0 auto 50px" }}>
          Our leadership team brings together decades of experience in international hospitality, design, and sustainable development.
        </p>

        <div style={{ display: "flex", gap: 24, maxWidth: 1100, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Team Member 1 */}
          <div style={{ flex: "1 1 220px", textAlign: "left" }}>
            <img src={"https://i.pinimg.com/1200x/aa/82/9f/aa829ff1157ed1f6fa3f5e2361b81fdd.jpg"} alt="Alexander Vance" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, marginBottom: 16 }} />
            <h4 style={{ fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 4px 0" }}>Alexander Vance</h4>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Chief Executive Officer</p>
          </div>

          {/* Team Member 2 */}
          <div style={{ flex: "1 1 220px", textAlign: "left" }}>
            <img src={"https://i.pinimg.com/1200x/83/0b/86/830b8631e40143d835eb822b5ddc9cb7.jpg"} alt="Sarah Jenkins" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, marginBottom: 16 }} />
            <h4 style={{ fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 4px 0" }}>Sarah Jenkins</h4>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Chief Operations Officer</p>
          </div>

          {/* Team Member 3 */}
          <div style={{ flex: "1 1 220px", textAlign: "left" }}>
            <img src={"https://i.pinimg.com/736x/d1/fb/e4/d1fbe448e2f118f4108ed6fed7e03e9b.jpg"} alt="Marcus Thorne" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, marginBottom: 16 }} />
            <h4 style={{ fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 4px 0" }}>Marcus Thorne</h4>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Creative Director</p>
          </div>

          {/* Team Member 4 */}
          <div style={{ flex: "1 1 220px", textAlign: "left" }}>
            <img src={"https://i.pinimg.com/736x/90/06/83/9006838f5f8347d83b65fea831b40eb9.jpg"} alt="Elena Rodriguez" style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 8, marginBottom: 16 }} />
            <h4 style={{ fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 4px 0" }}>Elena Rodriguez</h4>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#16439c", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Head of Sustainability</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ backgroundColor: "#052463", color: "#fff", padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Join the StayGo Community</h2>
        <p style={{ color: "#9ca3af", fontSize: 14, marginBottom: 32 }}>Experience the pinnacle of luxury travel. Browse our collection and find your next escape.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/hotellist"><button style={{ backgroundColor: "#ffffff", color: "#16439c",   border: "1px solid #16439c", padding: "12px 32px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Explore Hotels</button></Link>
          <Link to="/contact"><button style={{ backgroundColor: "#16439c", color: "#fff",  border: "1px solid gray", 
 padding: "12px 32px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Contact Us</button></Link>
        </div>
      </div>

      {/* Footer */}
 
      <Footer1></Footer1>
    </div>
  );
}

export default About;