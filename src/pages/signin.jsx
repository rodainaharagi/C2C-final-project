import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

// import navigate hook from react-router-dom 
import { useNavigate } from "react-router-dom";
// import react hook for managing state 
import { useState } from "react";
import "./sign.css";



export default function SignIn() {
  const navigate = useNavigate();
// State variables for email, password, error message, loading state, and password visibility 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");// stores validation error message
  const [loading, setLoading] = useState(false); // controls loading state
  const [showPassword, setShowPassword] = useState(false); // toggle password visibility


  // handle form submission with validation checks for email format and password length
  const handleSubmit = (e) => {
    e.preventDefault();
// Email Validation
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
// Password Validation
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

// clear errors and start loading 
    setError("");
    setLoading(true);

// Simulate API request
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");  
    }, 1500);
  };

  return (
   

    
// Form container
    <form onSubmit={handleSubmit}>
      <h2 className="auth-title">Welcome Back</h2>

      <p className="auth-subtitle">
        Experience luxury stays and world-class comfort in top destinations.
      </p>
{/* /* Email input field with icon  */}
     <div className="auth-field input-wrapper">
  <FaEnvelope className="input-icon" />
  <input
    className="auth-input"
    type="email"
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

{/* Password input field with icon and toggle visibility feature  */}
      <div className="auth-field input-wrapper">
  <FaLock className="input-icon" />

  {/* // Password input */}
<div className="auth-field input-wrapper">
  <FaLock className="input-icon" />

  <input
    className="auth-input"
    type={showPassword ? "text" : "password"} 
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEye /> : <FaEyeSlash />} 
  </span>
</div>
    </div>
      
{/* /*options: remember me + forgot password */ }
     <div className="auth-extra">
  <label className="remember-me">
    <input type="checkbox" /> Remember me
  </label>

  <button
    type="button"
    className="auth-link"
    onClick={() => alert("Forgot password flow")}
  >
    Forgot Password?
  </button>
</div>

{/* /* Show error message if exists */ }
      {error && <p className="form-error">{error}</p>}

{/* /* Submit button */ }
      <button className="auth-button" type="submit">
        {loading ? "Loading..." : "Sign In"}
      </button>
{/* /* Social sign in section */ }
      <div className="social-icons-container">
        <span className="social-label">Or sign in with</span>

        <div className="social-icons">
          <button type="button" className="social-btn social-btn--facebook">
            <FaFacebookF />
          </button>

          <button type="button" className="social-btn social-btn--instagram">
            <FaInstagram />
          </button>

          <button type="button" className="social-btn social-btn--xing">
            <FaTwitter/>
          </button>
        </div>
      </div>

      
{/* /* Link to sign up page */ }
      <div className="auth-footer">
        <span>Don't have an account?</span>

        <button
          type="button"
          className="auth-link"
          onClick={() => navigate("/signup")}
        >
          Sign up
        </button>
      </div>
      <hr />
      <div style={{display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center",color:"gray",fontSize:15}}>
        <p style={{margin:5}}>By signing in or creating an account,you agree with our <span >
           <a href="">Terms&Condations</a></span> and <span style={{color:"#16439c"}}>
             <a href="">Privacy Statment</a></span> </p> 

       </div>
    </form>
  );
}