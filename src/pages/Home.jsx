import Nav from "../components/navbar";
import Featuredhotels from "../components/featuredhotelscard";
import DestinationCard from "../components/destinationcard";
import Footer1 from "../components/footer1";
import Amenityicons from "../components/amenitiesicons";
import ReviewCard from "../components/reviewscard";
import CountdownTimer from "../components/timer";
import Imagehover from "../components/imagehover";
import { useState, useEffect } from "react";

function Home() {

  // ── Responsive hook ──
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = screenWidth <= 480;
  const isTablet = screenWidth > 480 && screenWidth <= 768; 
  const isLaptop = screenWidth > 768 && screenWidth <= 1024; 

  // ── Styles Object ──
  const styles = {

    home: {
      backgroundColor: "#f6f6f8",
      fontFamily: "Roboto, sans-serif",
      overflow: "hidden",
      boxSizing: "border-box",
      margin:0,
      padding:0,
    },

    welcomeSection: {
      backgroundImage:
        "url(https://i.pinimg.com/1200x/5d/77/b9/5d77b9bbbaa273fd351182ed8390e275.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px 20px",
      boxSizing: "border-box",
      width:'100%',
      overflowX:"hidden",
    },

    welcomeTitle: {
      fontSize: isMobile ? 22 : isTablet ? 28 : 40,
      color: "#ffffff",
      textShadow: "2px 2px 5px rgba(0,0,0,0.7)",
      textAlign: "center",
      lineHeight: 1.4,
    },

    welcomeSubtitle: {
      fontSize: isMobile ? 13 : isTablet ? 16 : 20,
      color: "#ffffff",
      textShadow: "2px 2px 5px rgba(0,0,0,0.7)",
      textAlign: "center",
      marginTop: 10,
      boxSizing: "border-box",
    },

    searchBar: {
      display: "flex",
      alignItems: isTablet ? "stretch" : "center",
      justifyContent: "space-between",
      flexDirection: isTablet ? "column" : "row",
      backgroundColor: "#ffffff",
      borderRadius: 10,
      padding: "15px 25px",
      marginTop: 30,
      width: "100%",
      maxWidth: 800,
      boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
      gap: 15,
      boxSizing: "border-box",
    },

    searchItem: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: "gray",
      fontSize: 14,
      flex: isTablet ? "unset" : 1,
      borderBottom: isTablet ? "1px solid #f0f0f0" : "none",
      paddingBottom: isTablet ? 8 : 0,
      boxSizing: "border-box",
    },

    searchBtn: {
      backgroundColor: "#16439c",
      color: "#ffffff",
      border: "none",
      borderRadius: 9,
      height: 50,
      width: isTablet ? "100%" : 120,
      cursor: "pointer",
      fontSize: 14,
      fontFamily: "Roboto, sans-serif",
      transition: "0.3s",
      boxSizing: "border-box",
    },

    sectionWrapper: {
      padding: "20px 20px 0",
      boxSizing: "border-box",
    },

    sectionHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: isMobile ? "flex-start" : "flex-end",
      flexDirection: isMobile ? "column" : "row",
      flexWrap: "wrap",
      gap: 10,
      marginBottom: 15,
      boxSizing: "border-box",
    },

    sectionTitle: {
      fontSize: isMobile ? 20 : isTablet ? 23 : 28,
      display: "block",
      boxSizing: "border-box",
    },

    sectionSubtitle: {
      color: "gray",
      fontSize: 15,
      marginTop: 4,
      boxSizing: "border-box",
    },

    viewAll: {
      color: "#16439c",
      fontSize: 15,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 5,
      boxSizing: "border-box",
    },

    hotelsGrid: {
      display: "grid",
     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: 25,
      marginBottom: 20,
      boxSizing: "border-box",
      
    },

    destinationsGrid: {
      display: "grid",
       gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: 65,
      marginTop: 15,
      marginBottom: 30,
      boxSizing: "border-box",
      width: "100%"
    },

    amenitiesSection: {
      backgroundColor: "#ebedf3",
      borderRadius: isMobile ? 15 : 30,
      margin: isMobile ? "20px 10px" : "50px 20px",
      padding: "30px 20px 40px",
      boxSizing: "border-box",
    },

    amenitiesHeader: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: 30,
      boxSizing: "border-box",
    },

    amenitiesTitle: {
      fontSize: isMobile ? 22 : isTablet ? 25 : 30,
      textShadow: "2px 2px 5px rgba(0,0,0,0.4)",
      boxSizing: "border-box",
    },

    amenitiesSubtitle: {
      color: "gray",
      marginTop: 8,
      boxSizing: "border-box",
    },

    amenitiesGrid: {
      display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: isMobile ? 15 : 20,
      justifyItems: "center",
      boxSizing: "border-box",
    },

    reviewsSection: {
      padding: "30px 20px",
      boxSizing: "border-box",
    },

    reviewsGrid: {
      display: "grid",
     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: 30,
      marginTop: 20,
      boxSizing: "border-box",
    },
  };

  // ── Data ──
  const hotels = [
    {
      id: 1,
      name: "Grand Plaza Hotel",
      location: "South Ari Atoll, Maldives",
      price: 450,
      image: "https://i.pinimg.com/1200x/ec/cf/e5/eccfe5e4a64506777c71d153a94bfc7c.jpg",
    },
    {
      id: 2,
      name: "Azure Resort",
      location: "Bali, Indonesia",
      price: 380,
      image: "https://i.pinimg.com/1200x/1b/77/6c/1b776cb327af791010b41c2ba1bf3d13.jpg",
    },
    {
      id: 3,
      name: "The Royal Palace",
      location: "Dubai, UAE",
      price: 600,
      image: "https://i.pinimg.com/736x/f0/4b/0b/f04b0bdd078053cc87c4eed58583a83b.jpg",
    },
    {
      id: 4,
      name: "Alpine Lodge",
      location: "Zermatt, Switzerland",
      price: 320,
      image: "https://i.pinimg.com/736x/ec/8a/d1/ec8ad1646b70f2baf89d575d0b3fbea2.jpg",
    },
  ];

  const Destinations = [
    {
      id: 1,
      name: "Aswan",
      image: "https://i.pinimg.com/736x/0b/19/55/0b19556b1798ca669245317f9785d4e3.jpg",
    },
    {
      id: 2,
      name: "Paris",
      image: "https://i.pinimg.com/1200x/be/08/d9/be08d9d7b0d57f9102f8d6ec3f9e2a0e.jpg",
    },
    {
      id: 3,
      name: "Dubai",
      image: "https://i.pinimg.com/1200x/e3/ab/3b/e3ab3bc0fc80cfdfd19d80b73d66e2e9.jpg",
    },
    {
      id: 4,
      name: "Bali",
      image: "https://i.pinimg.com/736x/38/e5/c7/38e5c784036d0d789c37a50e3e634432.jpg",
    },
    {
      id: 5,
      name: "Roma",
      image: "https://i.pinimg.com/736x/67/71/be/6771bec00b3f69cf5395c3024e56cc77.jpg",
    },
  ];

  const amenities = [
    { id: 1, icon: <i className="fa-solid fa-wifi"></i>, title: "Free WiFi" },
    { id: 2, icon: <i className="fa-solid fa-person-swimming"></i>, title: "Infinity Pool" },
    { id: 3, icon: <i className="fa-solid fa-spa"></i>, title: "Luxury Spa" },
    { id: 4, icon: <i className="fa-solid fa-dumbbell"></i>, title: "Gym Center" },
    { id: 5, icon: <i className="fa-solid fa-utensils"></i>, title: "Gourmet Dining" },
    { id: 6, icon: <i className="fa-solid fa-martini-glass"></i>, title: "Premium Bar" },
  ];

  const reviews = [
    {
      id: 1,
      text: "An unforgettable experience. The attention to detail at Azure Resort was beyond anything I've experienced. Truly five-star service.",
      name: "Sarah Johnson",
      job: "Travel Blogger",
      image: "https://i.pinimg.com/1200x/53/71/7e/53717eb0d8f58c3ffa799b25dd3cd1bc.jpg",
    },
    {
      id: 2,
      text: "Finding and booking the Grand Plaza was so easy. The amenities were exactly as described, if not better. Highly recommend!",
      name: "Michael Chen",
      job: "Business Traveler",
      image: "https://i.pinimg.com/1200x/92/ee/ec/92eeecfdbb5e48bd063f9a651fd654f2.jpg",
    },
    {
      id: 3,
      text: "The mountain views from Alpine Lodge were breathtaking. StayGo made our honeymoon booking absolutely seamless.",
      name: "Emma Wilson",
      job: "Photographer",
      image: "https://i.pinimg.com/736x/05/6c/85/056c85d23f30445c4ad7889967e6d9a1.jpg",
    },
  ];

  return (
    <div style={styles.home}>

      {/* Countdown Timer */}
      <div style={{ marginBottom: 26 }}>
        <CountdownTimer targetDate="2026-03-28T00:00:00" />
     </div>

      <Nav />

      {/* Hero Section */}
      <section style={styles.welcomeSection}>
        <strong style={styles.welcomeTitle}>
          Find Your Perfect Stay <br /> Anywhere in The World
        </strong>
        <p style={styles.welcomeSubtitle}>
          Experience Unparalleled luxury and comfort in the most iconic locations globally
        </p>

        {/* Search Bar */}
        <div style={styles.searchBar}>
          <div style={styles.searchItem}>
            <i className="fa-solid fa-location-dot"></i>
            <span>
              Destination <br />
              <small style={{ color: "#aaa", fontSize: 12 }}>Where are you going?</small>
            </span>
          </div>
          <div style={styles.searchItem}>
            <i className="fa-solid fa-calendar"></i>
            <span>
              CheckIn-OUT <br />
              <small style={{ color: "#aaa", fontSize: 12 }}>Add date</small>
            </span>
          </div>
          <div style={styles.searchItem}>
            <i className="fa-solid fa-user"></i>
            <span>
              Guests <br />
              <small style={{ color: "#aaa", fontSize: 12 }}>Add guests</small>
            </span>
          </div>
          <button style={styles.searchBtn}>
            <i className="fa-solid fa-magnifying-glass"></i> Search
          </button>
        </div>
      </section>

      {/* Featured Hotels */}
      <section style={styles.sectionWrapper}>
        <div style={styles.sectionHeader}>
          <div>
            <strong style={styles.sectionTitle}>Featured Hotels</strong>
            <p style={styles.sectionSubtitle}>
              Hand-picked luxury stays for your next adventure
            </p>
          </div>
          <p style={styles.viewAll}>
            View all <i className="fa-solid fa-arrow-right"></i>
          </p>
        </div>

        <div style={styles.hotelsGrid}>
          {hotels.map((hotel) => (
            <Featuredhotels
              key={hotel.id}
              image={hotel.image}
              name={hotel.name}
              location={hotel.location}
              price={hotel.price}
            />
          ))}
        </div>

        {/* Destinations */}
        <div style={{ ...styles.sectionHeader, marginTop:20}}>
          <strong style={styles.sectionTitle}>Popular Destinations</strong>
        </div>
        <div style={styles.destinationsGrid}>
          {Destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              image={destination.image}
              name={destination.name}
            />
          ))}
        </div>
      </section>

      {/* Amenities */}
      <div style={styles.amenitiesSection}>
        <div style={styles.amenitiesHeader}>
          <strong style={styles.amenitiesTitle}>World-Class Amenities</strong>
          <p style={styles.amenitiesSubtitle}>
            Everything you need for a comfortable stay
          </p>
        </div>
        <div style={styles.amenitiesGrid}>
          {amenities.map((item) => (
            <Amenityicons key={item.id} icon={item.icon} title={item.title} />
          ))}
        </div>
      </div>

      {/* Reviews */}
      <section style={styles.reviewsSection}>
        <strong style={styles.sectionTitle}>What Our Guests Say</strong>
        <div style={styles.reviewsGrid}>
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              text={review.text}
              name={review.name}
              job={review.job}
              image={review.image}
            />
          ))}
        </div>
      </section>

      {/* Signup */}
      <Imagehover />

      {/* Footer */}
      <Footer1 />
    </div>
  );
}

export default Home;