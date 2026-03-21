import { Link } from "react-router-dom";

function Featuredhotels({ image, name, location, price}) {
  return (
    <div className="featuredhotels">
      <Link to="/hoteldetails"><img style={{
          width:"100%",
          height:250,
          borderRadius:15,
        
      }} src={image} alt={name} className="hotel-image" /></Link>

      <div className="hotels-data">
       

        <strong style={{
            fontSize:19,
        }}>{name}</strong>

        <p style={{
            color:"gray",
            fontSize:15,

        }}>{location}</p>

      <p >
        <span style={{
             color: "#16439c",
             fontWeight:"bold",
         }}>${price}</span>
        <span style={{ color: "gray" }}>/ night</span>
      </p>
      </div>
    </div>
  );
}

export default Featuredhotels;