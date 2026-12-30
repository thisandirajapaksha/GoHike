import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mountain, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      login({
        name: data.name,
        email: data.email,
        token: data.token,
      });

      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to login.");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div className="auth-page">

      <div className="auth-image">
        <div className="auth-image-overlay">

          <Mountain size={45} />

          <h1>Your Next Adventure<br />Starts Here.</h1>

          <p>
            Explore trails, discover destinations and
            connect with the GoHike community.
          </p>

        </div>
      </div>

      <div className="auth-form-container">

        <Link to="/" className="auth-logo">
          <Mountain size={27} />
          GoHike
        </Link>

        <div className="auth-form-content">

          <span className="auth-label">WELCOME BACK</span>

          <h2>Login to GoHike</h2>

          <p className="auth-description">
            Continue your outdoor journey with us.
          </p>

          <button
            className="google-btn"
            type="button"
            onClick={handleGoogleLogin}
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <div className="auth-divider">
            <span>OR LOGIN WITH EMAIL</span>
          </div>

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>

            <div className="input-wrapper">
              <Mail size={18} />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <label>Password</label>

            <div className="input-wrapper">
              <Lock size={18} />

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit-btn">
              Login <ArrowRight size={18} />
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;