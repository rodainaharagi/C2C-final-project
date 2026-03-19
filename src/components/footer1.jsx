function Footer1() {
  return (
    <footer
      style={{
        background: "#ffffff",
        padding: "60px 80px 20px",
        fontFamily:"Roboto,sans-serif",
        
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 40
        }}
      >
        {/* About */}
        <div>
          <h2 style={{ color: "#16439c", 
            marginBottom:10,
            fontWeight:"bold",
            fontSize:25,
             }}>
            StayGo
          </h2>

          <p style={{ color: "gray", 
            fontSize:14, lineHeight:1.6,
             }}>
            Connecting travelers with the world's most exquisite hotels and
            resorts since 2010. Experience the art of luxury travel.
          </p>

          <div style={{ marginTop: 15,
             fontSize: 18, }}>
            <span style={{ marginRight: 10 }}><i class="fa-solid fa-globe"></i></span>
            <span style={{ marginRight: 10}}><i className="fa-solid fa-paperclip"></i></span>
            <span><i className="fa-solid fa-gear"></i></span>
          </div>
        </div>

        {/* Explore */}
        <div >
          <h4 style={{ marginBottom: 10,fontSize:17}}>Explore</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: 8 }}>Hotels</li>
            <li style={{ marginBottom: 8 }}>Destinations</li>
            <li style={{ marginBottom: 8 }}>Travel Guides</li>
            <li style={{ marginBottom: 8 }}>Amenities</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 style={{ marginBottom: 10 ,fontSize:17}}>Company</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom:8 }}>About Us</li>
            <li style={{ marginBottom: 8 }}>Careers</li>
            <li style={{ marginBottom: 8 }}>Terms of Service</li>
            <li style={{ marginBottom: 8 }}>Privacy Policy</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 style={{ marginBottom: 10 ,fontSize:17}}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: 8}}>Help Center</li>
            <li style={{ marginBottom: 8}}>Contact Us</li>
            <li style={{ marginBottom: 8}}>FAQs</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          borderTop: "1px solid #ddd",
          marginTop: 40,
          paddingTop:15,
          textAlign: "center",
          fontSize: 13,
          color: "gray"
        }}
      >
        © 2026 StayGo. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer1;

