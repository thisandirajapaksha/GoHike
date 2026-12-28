import { Mountain } from "lucide-react";
import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      {/* Logo */}

      <a href="/" className="navbar-logo">

        <Mountain size={30} />

        <span>TRAILORA</span>

      </a>


      {/* Navigation Links */}

      <div className="nav-links">

        <a href="/">Home</a>

        <a href="/explore">Explore Trails</a>

        <a href="/guides">Hiking Guides</a>

        <a href="#about">About Us</a>

        <a href="/contact">Contact</a>

      </div>


      {/* Authentication Buttons */}

      <div className="nav-buttons">

        <button className="login-btn">
          Login
        </button>

        <button className="signup-btn">
          Sign Up
        </button>

      </div>

    </nav>

  );

}

export default Navbar;