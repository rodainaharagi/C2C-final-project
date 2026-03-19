function Amenityicons(props){
  return(
    <div style={{textAlign:"center"}}>
      <div style={{
        background:"#ffffff",
        width:60,
        padding:16,
        borderRadius:"50%",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        marginTop:30,
        color:"#16439c",
       fontFamily:"Roboto,sans-serif",

        
      }}>
        {props.icon}
      </div>

      <p style={{
        color:"black",
        marginBottom:40,
      }}>{props.title}</p>
    </div>
  )
}

export default Amenityicons;