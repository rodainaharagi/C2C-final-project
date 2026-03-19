// AuthPage.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "../pages/signin";
import SignUp from "../pages/signup";
import { Outlet } from "react-router-dom";

export default function AuthPage() {
  return (
    <main className="app-page">
      <video autoPlay muted loop className="background-video">
        <source src="src/assets/video/Luxury.mp4" type="video/mp4" />
      </video>

      
        <div className="auth-card">
        <Outlet /> {/* هنا هيتعرض SignIn أو SignUp */}
      </div>
     
    </main>
  );
}