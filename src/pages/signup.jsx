import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate,Link } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./sign.css";


export default function SignUp() {
  const navigate = useNavigate();
// State variables for form inputs and validation error message
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");// stores error message
  const [showPassword, setShowPassword] = useState(false);
//handle form submission 
  const handleSubmit = (e) => {
    e.preventDefault(); //prevent page reload on form submission
// Validate name
    if(name.length < 3) {
      setError("Name must be at least 3 characters long.");
      return;
    }
// Validate email format
    if(!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
// Validate password strength
    if(password.length < 8) {
      setError("Weak password.");
      return;
    }
// If all validations pass, clear error and navigate to home page
    setError("");
    navigate("/home");
  };

  return (
// form container
    <form onSubmit={handleSubmit}>
  <h2 className="auth-title">Create an account</h2>
  <p className="auth-subtitle">
    Experience luxury stays and world-class comfort in top destinations.
  </p>

{/* //Name input  */}
      <div className="auth-field input-wrapper">
    <FaUser className="input-icon" />
    <input
      className="auth-input"
      type="text"
      placeholder="Full Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
    />
  </div>
{/* // Email input */}
       <div className="auth-field input-wrapper">
    <FaEnvelope className="input-icon" />
    <input
      className="auth-input"
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />
  </div>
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
{/* //clear error message if exists  */}
       {error && <p className="form-error">{error}</p>}

{/* // Submit button */}
      <button className="auth-button" type="submit">
        Sign Up
      </button>

      <div className="auth-footer">
        <span>Already have an account?</span>

        <button
          type="button"
          className="auth-link"
          onClick={() => navigate("/signin")}
        >
          Sign in
        </button>
      </div>
<hr />
      <div style={{display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center",color:"gray",fontSize:15}}>
        <p style={{}}>By signing in or creating an account,you agree with our <span > 
          <a href="">Terms&Condations</a></span> and <span style={{color:"#16439c"}}> 
            <a href="">Privacy Statment</a></span> </p> 
    
       </div>
    </form>
  );
}