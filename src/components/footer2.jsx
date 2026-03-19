function Footer2(){
    return(
      
   <footer style={{
       background: "#ffffff",
     fontFamily:"Roboto,sans-serif",
       display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    
   }}>
        <div
        style={{
          borderTop: "1px solid #ddd",
          paddingTop:20,
          paddingBottom:20,
          paddingLeft:10,
          textAlign: "center",
          fontSize: 13,
          color: "gray"
        }}
      >
        © 2026 Hotel. All rights reserved.
      </div>  

        <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "20px",
          margin: 0,
          padding: 10,
          color:"gray",
          fontSize:13,
                }}>
        <li>Privacy Policy</li>
        <li>Terms of Service</li>
        <li>Cookies</li>
      </ul>

        </footer>
    )
}

export default Footer2;