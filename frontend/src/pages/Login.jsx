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
            <svg
  className="google-icon"
  viewBox="0 0 48 48"
  width="22"
  height="22"
  aria-hidden="true"
>
  <path
    fill="#EA4335"
    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 3.15 13.22l7.98 6.19C13.02 13.72 18.03 9.5 24 9.5Z"
  />
  <path
    fill="#4285F4"
    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.26 5.63c4.23-3.91 6.52-9.67 6.52-17.28Z"
  />
  <path
    fill="#FBBC05"
    d="M11.13 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"
  />
  <path
    fill="#34A853"
    d="M24 48c6.47 0 11.91-2.13 15.46-5.79l-7.26-5.63c-2.02 1.35-4.6 2.15-8.2 2.15-5.97 0-10.98-4.22-12.87-9.98l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
  />
</svg>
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