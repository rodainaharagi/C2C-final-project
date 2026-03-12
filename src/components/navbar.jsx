
function Nav(){
    return(
<div>
        <nav style={{ display:"flex",
            alignItems:"center",
            justifyContent:"space-between",
            backgroundColor:"#ffffff",
            height:70, 
           fontFamily:"Roboto,sans-serif",
            
            }}>
            <strong style={{display:"flex",
                fontSize:27,
                color:"#16439c",
                margin:30
            }}>Hotel</strong>

            <ul style={{ display:"flex" ,
             gap:40, 
             color:"Black",
             fontSize:15,
             fontFamily:"Roboto,sans-serif",  
             }}>
              <li>Home</li>
              <li>Hotels</li>
              <li>About</li>
              <li>Contact</li>
              <li> <button style={{
                backgroundColor:"#16439c",
                color:"#ffffff",
                borderRadius:9,
                height:40,
                marginRight:10,
                width:120,
                cursor:"pointer",
              }} >Book Now</button></li>
            </ul>
           
        </nav>
      </div> 
    )
}

export default Nav;