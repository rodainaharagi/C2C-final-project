import React from 'react';
import Nav from '../components/navbar';
import Footer1 from '../components/footer1';
import { Link } from 'react-router-dom';



const HotelDetailsPage = () => {
  return (
    <div style={styles.pageContainer}>
        <Nav />
      {/* 1. PHOTO GALLERY */}
      <section style={styles.galleryGrid}>
        <div style={styles.mainPhotoContainer}>
          <img src={"https://i.pinimg.com/736x/1c/6d/93/1c6d93c5084f4e1cb6ab4d9e4e2de30a.jpg"} alt="Resort Pool" style={styles.fillImage} />
        </div>
        <div style={styles.sidePhotosGrid}>
          <img src={"https://i.pinimg.com/736x/88/0a/59/880a590477208ba53e1c2f91534d2556.jpg"} alt="Room View" style={styles.fillImage} />
          <img src={"https://i.pinimg.com/736x/05/a7/2d/05a72d4d4cd8f88155d5b72e736b5362.jpg"} alt="Dining" style={styles.fillImage} />
          <img src={"https://i.pinimg.com/1200x/ed/43/60/ed436020e1143a575b86ef7776edbbfa.jpg"} alt="Lounge" style={styles.fillImage} />
          <div style={styles.viewAllOverlay}>
            <img src={"https://i.pinimg.com/736x/f0/90/25/f09025e03ed5a3e604da038de17a2996.jpg"} alt="Aerial" style={styles.fillImage} />
            <div style={styles.overlayText}>View all photos</div>
          </div>
        </div>
      </section>

      {/* 2. HEADER */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <p style={styles.stars}>★★★★★ Luxury Resort</p>
          <h1 style={styles.title}>Grand Azure Resort & Spa</h1>
          <p style={styles.address}>📍 123 Coastal Drive, South Ari Atoll, Maldives</p>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.ratingContainer}>
            <div style={styles.ratingInfo}>
              <span style={styles.ratingStatus}>Excellent</span>
              <span style={styles.reviewCount}>1,240 verified reviews</span>
            </div>
            <div style={styles.scoreBox}>4.8</div>
          </div>
          <button style={styles.mapButton}>View on Map</button>
        </div>
      </header>

      {/* 3. ABOUT & AMENITIES */}
      <div style={styles.mainLayout}>
        <div style={styles.leftCol}>
          <section style={styles.section}>
            <h2 style={styles.subTitle}>About this hotel</h2>
            <p style={styles.description}>
              Escape to paradise at the Grand Azure Resort & Spa, where pristine white sands 
              meet the crystal-clear turquoise waters of the Maldives.
            </p>
          </section>
          <section style={styles.section}>
            <h2 style={styles.subTitle}>Popular amenities</h2>
            <div style={styles.amenityGrid}>
              <span style={styles.amenity}>🏊 Infinity Pool</span>
              <span style={styles.amenity}>💆 Luxury Spa</span>
              <span style={styles.amenity}>🏋️ Gym & Fitness</span>
              <span style={styles.amenity}>📶 Free High-speed Wi-Fi</span>
            </div>
          </section>
        </div>
        <aside style={styles.sidebarCard}>
          <img src={"https://i.pinimg.com/736x/dc/c9/ff/dcc9ff237ed54d3a1687c30ce0184936.jpg"} alt="Map" style={styles.miniMap} />
          <h3 style={styles.sidebarTitle}>Location Highlights</h3>
          <ul style={styles.locationList}>
            <li style={styles.locationItem}>Male Int. Airport <span style={styles.dimText}>25 min boat</span></li>
            <li style={styles.locationItem}>Coral Reef Park <span style={styles.dimText}>10 min walk</span></li>
          </ul>
        </aside>
      </div>

      {/* 4. ROOM SELECTION */}
      <section style={styles.roomSection}>
        <h2 style={styles.subTitle}>Choose your room</h2>
        <div style={styles.roomGrid}>
          <RoomCard img={"https://i.pinimg.com/1200x/54/7c/b8/547cb88dbd2a5df54a8a3d207656934a.jpg"} tag="MOST POPULAR" title="Ocean View Suite" price="450" />
          <RoomCard img={"https://i.pinimg.com/1200x/9f/6c/fe/9f6cfeb8ec656e73e7827001f8adaf89.jpg"} title="Overwater Villa" price="890" />
          <RoomCard img={"https://i.pinimg.com/736x/d1/88/c3/d188c31b615a9f28a971329abe3a988a.jpg"} tag="TOP TIER" title="Pool Villa" price="1,250" />
        </div>
      </section>

      {/* 5. GUEST REVIEWS SECTION */}
      <section style={styles.reviewsSection}>
        <h2 style={styles.subTitle}>Guest Reviews</h2>
        <div style={styles.reviewsOverview}>
          <div style={styles.overallScoreBox}>
            <div style={styles.largeScore}>4.8</div>
            <div style={styles.stars}>★★★★★</div>
            <div style={styles.dimText}>Based on 1,240 stays</div>
          </div>
          <div style={styles.ratingBars}>
            <RatingBar label="Cleanliness" score="4.9" width="98%" />
            <RatingBar label="Service" score="4.7" width="94%" />
            <RatingBar label="Location" score="5.0" width="100%" />
            <RatingBar label="Facilities" score="4.5" width="90%" />
          </div>
        </div>

        <div style={styles.reviewList}>
          <ReviewItem 
            initials="JD" 
            name="John Doe" 
            date="2 weeks ago • Couple Trip" 
            score="5.0"
            title="Paradise found!" 
            comment="Absolutely incredible experience from start to finish. The service was impeccable, the water villas are stunning..." 
          />
          <ReviewItem 
            initials="SM" 
            name="Sarah Miller" 
            date="1 month ago • Solo Traveler" 
            score="4.0"
            title="Beautiful but busy" 
            comment="The resort is breathtaking and the spa treatments were world-class. Only downside was that the main pool area got quite crowded..." 
          />
        </div>
        <button style={styles.readMoreBtn}>Read all 1,240 reviews</button>
      </section>
          <Footer1 />
    </div>
  );
};

// --- SUB-COMPONENTS ---

const RoomCard = ({ img, tag, title, price }) => (
  <div style={styles.card}>
    <div style={styles.cardImgWrapper}>
      {tag && <span style={styles.cardTag}>{tag}</span>}
      <img src={img} alt={title} style={styles.fillImage} />
    </div>
    <div style={styles.cardContent}>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardText}>King bed, Private balcony, Ocean Views...</p>
      <div style={styles.cardFooter}>
        <div style={styles.price}><strong>${price}</strong> <span style={styles.dimText}>/ night</span></div>
       <Link to="/booking"><button style={styles.reserveBtn}>Reserve Room</button></Link> 
      </div>
    </div>
  </div>
);

const RatingBar = ({ label, score, width }) => (
  <div style={styles.barRow}>
    <span style={styles.barLabel}>{label}</span>
    <div style={styles.barTrack}><div style={{...styles.barFill, width}}></div></div>
    <span style={styles.barScore}>{score}</span>
  </div>
);

const ReviewItem = ({ initials, name, date, score, title, comment }) => (
  <div style={styles.reviewItem}>
    <div style={styles.reviewHeader}>
      <div style={styles.avatar}>{initials}</div>
      <div style={styles.reviewMeta}>
        <strong>{name}</strong>
        <div style={styles.dimText}>{date}</div>
      </div>
      <div style={styles.individualScore}>{score} ★</div>
    </div>
    <h4 style={styles.reviewTitle}>{title}</h4>
    <p style={styles.reviewComment}>{comment}</p>

  </div>
);

// --- STYLES ---

const styles = {
  // --- General Page ---
  pageContainer: {
    
    fontFamily: 'sans-serif',
    color: '#111',
    width: '100%',
    boxSizing: 'border-box',
    padding:0,
    margin:0,
    
  },

  // --- Gallery ---
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '10px',
    height: '450px',
    marginBottom: '40px',
    padding:40
  },
  mainPhotoContainer: { borderRadius: '25px', overflow: 'hidden',padding:"0 10px" },
  sidePhotosGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',padding:"0 20px", },
  fillImage: { width: '100%', height: '100%', objectFit: 'cover' },
  viewAllOverlay: { position: 'relative', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', },
  overlayText: { 
    position: 'absolute', 
    inset: 0, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    color: '#fff', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    fontWeight: 'bold',
    fontSize: '1rem',
    
  },

  // --- Header ---
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '50px', flexWrap: 'wrap', gap: '20px',padding:"150px 70px 0 70px",},
  headerLeft: { flex: 1, minWidth: '250px' },
  headerRight: { display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' },
  title: { fontSize: '2rem', margin: '5px 0',fontWeight:"bold", },
  stars: { color: '#fbbf24', fontSize: '1rem' },
  scoreBox: { backgroundColor: '#16439C', color: '#fff', padding: '10px 15px', borderRadius: '18px', fontSize: '1.2rem', fontWeight: 'bold' },
  ratingContainer: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' },
  mapButton: { width: '150px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer', backgroundColor: '#fff' },

  // --- Main Content Layout ---
  mainLayout: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', marginBottom: '50px', flexWrap: 'wrap',padding:"10px 50px" },
  leftCol: { display: 'flex', flexDirection: 'column', gap: '30px' },

  section: { marginBottom: '30px' },
  subTitle: { fontSize: '1.4rem', marginBottom: '15px', fontWeight: 'bold' },
  description: { fontSize: '1rem', lineHeight: '1.6', color: '#4b5563' },

  amenityGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' },
  amenity: { fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' },

  sidebarCard: { border: '1px solid #eee', padding: '20px', borderRadius: '12px', height: 'fit-content' },
  miniMap: { width: '100%', height: '150px', borderRadius: '8px', objectFit: 'cover', marginBottom: '15px' },
  sidebarTitle: { fontWeight: 'bold', marginBottom: '10px' },
  locationList: { listStyle: 'none', padding: 0, margin: 0 },
  locationItem: { marginBottom: '8px', fontSize: '0.95rem' },
  dimText: { color: '#6b7280', fontSize: '0.85rem', marginLeft: '5px' },

  // --- Room Section ---
  roomSection: { marginBottom: '50px' },
  roomGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' ,padding:"0 50px"},
  card: { border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  cardImgWrapper: { height: '180px', position: 'relative' },
  cardTag: { position: 'absolute', top: '10px', left: '10px', background: '#16439C', color: '#fff', padding: '3px 8px', borderRadius: '15px', fontSize: '0.7rem' },
  cardContent: { padding: '15px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
  cardTitle: { fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '8px' },
  cardText: { fontSize: '0.9rem', color: '#4b5563', marginBottom: '10px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: '1rem',color:"#16439C",fontWeight:"bold" },
  reserveBtn: { background: '#16439C', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' },

  // --- Reviews Section ---
  reviewsSection: { marginTop: '60px', borderTop: '1px solid #eee', paddingTop: '40px',padding:"20px 90px" },
  reviewsOverview: { display: 'flex', gap: '60px', marginBottom: '40px', flexWrap: 'wrap' },
  overallScoreBox: { minWidth: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  largeScore: { fontSize: '3rem', fontWeight: 'bold' },
  ratingBars: { flex: 1 },
  barRow: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' },
  barLabel: { width: '100px', fontSize: '0.9rem' },
  barTrack: { flex: 1, height: '8px', background: '#f3f4f6', borderRadius: '4px' },
  barFill: { height: '100%', background: '#16439C', borderRadius: '4px' },
  barScore: { width: '30px', fontSize: '0.8rem', textAlign: 'right' },

  reviewItem: { background: '#f9fafb', padding: '25px', borderRadius: '12px', marginBottom: '20px' },
  reviewHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' },
  avatar: { width: '40px', height: '40px', background: '#d1d5db', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  reviewMeta: { flex: 1 },
  individualScore: { color: '#16439C', fontWeight: 'bold' },
  reviewTitle: { margin: '0 0 10px 0', fontWeight: 'bold' },
  reviewComment: { color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.5' },
  readMoreBtn: { width: '100%', padding: '12px', background: '#fff', border: '1px solid #eee', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
};

export default HotelDetailsPage;