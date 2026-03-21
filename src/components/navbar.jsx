import { Link } from "react-router-dom";
function Nav(){
 
    return(
<div>
      
        <nav style={{ display:"flex",
            justifyContent:"space-between",
            fontFamily:"Roboto,sans-serif",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.4)",
            borderRadius:10,
            width:"100%",
            backgroundColor:"#ffffff",
            alignItems:"baseline",

            
            }}>
            <strong style={{display:"flex",
                fontSize:27,
                color:"#16439c",
                margin:15,
            }}>StayGo</strong>

            <ul style={{ display:"flex" ,
             gap:40, 
             color:"Black",
             fontSize:15,
             alignItems:"baseline",
             listStyle:"none",

             }}>
             
                 
             <li><Link to="/home">Home</Link></li> 
             <li> <Link to="/aboutus">About</Link></li>
             {/* <li><Link to="/contact">Contact</Link></li> */}
             <li><Link to="/signin">SignIn</Link></li>
             <li style={{fontSize:18}}><Link to="/dashboard"><i className="fa-regular fa-circle-user"></i></Link></li>
 
              <li><Link to="/hotellist"> <button style={{
                backgroundColor:"#16439c",
                color:"#ffffff",
                borderRadius:9,
                height:40,
                marginRight:10,
                width:120,
                cursor:"pointer",
            
              }} >Book Now</button></Link></li>
            </ul>
           
        </nav>
      
      </div> 
    )
}

export default Nav;