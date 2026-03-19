import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Nav from "./components/navbar";
import Home from "./pages/Home";
import SignIn from "./pages/signin";
import SignUp from "./pages/signup";   
import Hotels from "./pages/hotellist";
import Dashboard from "./pages/dashboard";
import Booking from "./pages/booking";
import Contact from "./pages/contact";
import About from "./pages/aboutus";
import HotelDetailsPage from "./pages/hoteldetails";
import AuthPage from "./components/authpage";




function App(){
   
   return (
    <BrowserRouter>
 
  

      <Routes>

          
        <Route path="/" element={<AuthPage />}>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
      </Route>

        
        <Route path="/home" element={<Home />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hotellist" element={<Hotels />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/booking" element={< Booking/>} />
          <Route path="/hoteldetails" element={<HotelDetailsPage />} />
      </Routes>
    
    </BrowserRouter>


  );
}
	

export default App;
