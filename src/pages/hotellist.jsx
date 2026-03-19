import React, { useState } from "react";
import Nav from "../components/navbar";
import Footer1 from "../components/footer1";
import NextPage from "../components/nextpage";
import { Link } from "react-router-dom";

export default function Hotels() {

const hotelsData = [
{
name: "Grand Plaza Resort",
location: " Maldives",
price: 320,
rating: 5,
img: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
},
{
name: "L'Opera Boutique",
location: "Paris",
price: 185,
rating: 4,
img: "https://images.unsplash.com/photo-1572611932849-7f0f116fb2f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Qm91dGlxdWV8ZW58MHx8MHx8fDA%3D"
},
{
name: "Eiffel View Lodge",
location: "Paris",
price: 450,
rating: 5,
img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
},
{
name: "Hotel de Ville",
location: "London",
price: 120,
rating: 3,
img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791"
}
];

const [price, setPrice] = useState(500);
const [stars, setStars] = useState([]);

const handleStars = (value) => {
if(stars.includes(value)){
setStars(stars.filter((s)=> s !== value));
}else{
setStars([...stars,value]);
}
};

const filteredHotels = hotelsData.filter((hotel)=>{
return hotel.price <= price &&
(stars.length === 0 || stars.includes(hotel.rating));
});

return (

<div
  style={{
    padding: 0,
    margin: 0,
    fontFamily: "Roboto, sans-serif",
    backgroundColor: "#f6f6f8",
    width: "100vw",      
    height: "100vh",     
    overflowX: "hidden",
  }}
>

  <Nav />

<div className="row d-flex justify-content-between">

{/* Sidebar */}
<div className="col-md-3">

<div style={{
padding:"10px 30px 80px 30px",
background:"#fff",
borderRadius:"12px",
boxShadow:"0 4px 10px rgba(0,0,0,0.05)"
}}>

<h5 style={{fontWeight:"bold",fontSize:25}}>Filters</h5>

<p className="fw-bold">Price</p>

<input
type="range"
min="50"
max="500"
value={price}
onChange={(e)=> setPrice(e.target.value)}
className="form-range"
/>

<p>${price}</p>

<p className="fw-bold mt-3">Stars</p>

<label><input type="checkbox" onChange={()=>handleStars(5)} /> 5 ⭐</label><br/>
<label><input type="checkbox" onChange={()=>handleStars(4)} /> 4 ⭐</label><br/>
<label><input type="checkbox" onChange={()=>handleStars(3)} /> 3 ⭐</label>

<hr/>

<h6>Amenities</h6>

<label><input type="checkbox" /> Free WiFi</label><br/>
<label><input type="checkbox" /> Pool</label><br/>
<label><input type="checkbox" /> Parking</label>

<hr/>

<h6>Popular Locations</h6>

<ul style={{listStyle:"none", padding:0}}>
<li style={{cursor:"pointer"}}>Paris</li>
<li style={{cursor:"pointer"}}>London</li>
<li style={{cursor:"pointer"}}>Dubai</li>
</ul>

</div>
</div>

{/* Hotels */}
<div className="col-md-8 px-0"> 
  <div className="row gx-0 gy-0"> 
  <h3 style={{fontWeight:"bold",paddingTop:30,fontSize:27}}>Hotels </h3>
  <p style={{color:"gray"}}>124 properties found</p>

{filteredHotels.map((hotel,index)=>(

<div style={{padding:20}} className="col-md-6" key={index}>

<div style={{
borderRadius:"12px",
overflow:"hidden",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)"
}}>

<div style={{position:"relative"}}>

<Link to="/hoteldetails"><img
src={hotel.img}
alt=""
style={{
width:"100%",
height:"200px",
objectFit:"cover",

}}
/> </Link>

<button style={{
position:"absolute",
top:"10px",
right:"10px",
border:"none",
borderRadius:"50%",
width:"35px",
height:"35px",
background:"#fff",
cursor:"pointer",

}}>
❤
</button>

</div>

<div style={{padding:"15px"}}>

<div style={{
display:"flex",
justifyContent:"space-between"
}}>

<h5 style={{fontWeight:"bold"}}>{hotel.name}</h5>

<span style={{
background:"#dcfce7",
padding:"4px 8px",
borderRadius:"6px"
}}>
{hotel.rating} ★
</span>

</div>

<p style={{color:"#777"}}>{hotel.location}</p>

<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}>

<h5 style={{color:"#16439c",fontWeight:"bold"}}>
${hotel.price} <span style={{color:"#777", fontSize:"14px"}}>/night</span>
</h5>



<Link to="/booking"><button style={{backgroundColor:"#16439c"}} className="btn btn-dark">
Book Now
</button> </Link>

</div>

</div>

</div>

</div>

))}

</div>

</div>

</div>
<NextPage />
<Footer1 />
</div>

);
}