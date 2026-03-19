import { useState } from "react";
import { Link } from "react-router-dom";

function Imagehover() {
  const [hover, setHover] = useState(false);

  return (
    <div
  onMouseEnter={() => setHover(true)}
  onMouseLeave={() => setHover(false)}
  style={{
    
    height: 250,
     borderRadius:30,
     margin:60,
    fontFamily:"Roboto,sans-serif",

    backgroundImage: hover
      ? "url('https://i.pinimg.com/1200x/34/57/a7/3457a772da53d07d9d79846f42de53e7.jpg')"
      : "linear-gradient(rgba(22,67,156,0.6), rgba(22,67,156,0.8)), url('https://i.pinimg.com/1200x/34/57/a7/3457a772da53d07d9d79846f42de53e7.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative", 
    transition: "0.4s"
  }}
>
  <div
    style={{
      position: "absolute", 
      top: "50%",         
      left: "50%",          
      transform: "translate(-50%, -50%)", 
      color: "#ffffff",
      textAlign: "center"
    }}
  >
    <div>
              <strong style={{
                display:"flex",
                justifyContent:"center",
                color:"#ffffff",
                fontSize:35,
                textShadow: "2px 2px 5px rgba(0,0,0,0.4)",
               fontFamily:"Roboto,sans-serif",
  
              }}>Start Your Journey Today</strong>


              <p style={{
                color:"#ffffff",
              }}>Unlock exclusive deals and 
                early access to the world's most luxurious accommodations
                 by joining our membership program.</p>

              <div style={{
                display:"flex",
                justifyContent:"center",
                margin:30,
                
              }} >
              <Link to="/signup"><button style={{
                backgroundColor:"#ffffff",
                color:"#16439c",
                borderRadius:9,
                height:50,
                marginRight:10,
                width:120,
                cursor:"pointer",
               border: "1px solid #16439c",

                
              }}> SignUp Now</button></Link>

              <Link to="/hotellist"><button  style={{
                backgroundColor:"#16439c",
                color:"#ffffff",
                borderRadius:9,
                height:50,
                marginRight:10,
                width:190,
                cursor:"pointer",
               border: "1px solid gray",


                
         
              }}>Explore Destinations</button></Link>
              </div> 
            </div>
  </div>
</div>
  );
}

export default Imagehover;