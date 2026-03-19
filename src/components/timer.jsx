import { useState, useEffect } from "react";

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const distance = new Date(targetDate) - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div style={{
      position: "fixed",  
      top: 0,
      left: 0,
      width: "100%",
      height:40,
      backgroundColor: "#16439c",
      color: "#ffffff",
      textAlign: "center",
      padding: "10 0",
      fontSize: 20,
      fontWeight: "bold",
      boxShadow: "0 4px 6px rgba(0,0,0,0.6)",
      zIndex: 9999,
      display:"flex",
      justifyContent:"center",
      borderRadius:5,
  

    }}>
      <h2 style={{
        marginRight:10,
        fontSize:25,
        fontFamily: "Roboto, sans-serif",
        fontWeight:"bold",
        alignItems:"baseline",

      }}>Don't Forget Our Eid Offers   </h2>
      <span style={{ margin: "0 10" ,fontSize:25}}>{timeLeft.days}</span>:
      <span style={{ margin: "0 10" ,fontSize:25}}>{timeLeft.hours}</span>:
      <span style={{ margin: "0 10" ,fontSize:25}}>{timeLeft.minutes}</span>:
      <span style={{ margin: "0 10",fontSize:25 }}>{timeLeft.seconds}</span>
    </div>
  );
}

export default CountdownTimer;