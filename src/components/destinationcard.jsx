import { Link } from "react-router-dom";


function DestinationCard({ name, image }) {
  return (
    <Link to="/hotellist"><div className="destinationcard"
      style={{ backgroundImage: `url(${image})` ,
          width:"100%",
          height:220,
          borderRadius:15,
          backgroundSize:"cover",
          backgroundPosition:"center",
          
          
            
    
    }}
    >
      <h3 style={{
        color:"#ffffff",
        textShadow: "2px 2px 5px rgba(0,0,0,0.7)",
        fontSize:17,
        fontFamily:"Roboto,sans-serif",
        marginLeft:10,
        fontWeight:"bold",
        marginTop:10,
        display:"flex",
        flexDirection:"column",


      }}>{name}</h3>
    </div></Link>
  );
}

export default DestinationCard;