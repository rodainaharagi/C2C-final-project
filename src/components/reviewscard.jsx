function ReviewCard(reviews){
  return(
    <div style={{
      background:"#fff",
      padding:30,
      borderRadius:14,
      width:"75%",
      marginLeft:50,
      display:"flex",
      flexDirection:"column",
      justifyContent:"space-between",
      fontFamily:"Roboto,sans-serif",

    }}>
        <div style={{display:"flex",
         gap:3, 
         marginTop:10,
         fontSize:10,
         color:"#fbbf24"}}>
          <i className="fa-solid fa-star" ></i>  
          <i className="fa-solid fa-star" ></i>  
          <i className="fa-solid fa-star" ></i>  
          <i className="fa-solid fa-star" ></i>  
          <i className="fa-solid fa-star" ></i>  

        </div>

      <p style={{
        color:"gray",
        
      }}> {reviews.text}</p>

   

      <div style={{display:"flex", alignItems:"center", gap:10}}>
        <img src={reviews.image}   style={{borderRadius:"50%",

            width:"15%",
        }}/>

        <div>
          <h4 style={{
            fontWeight:"bold",
            fontSize:17,
            gap:40,
          }}>{reviews.name}</h4>
          <span style={{
            color:"gray",
            fontSize:13,
          }}>{reviews.job}</span>
        </div>

      </div>

    </div>
  )
}

export default ReviewCard;