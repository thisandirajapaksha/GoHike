import { useState } from "react";
import {
  Mountain,
  MapPin,
  Compass,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Backpack,
  Users,
  Camera,
  Leaf,
  Star,
  Mail,
  Phone,
} from "lucide-react";

import "../App.css";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const destinations = [
    {
      name: "Ella Rock",
      location: "Ella, Sri Lanka",
      description:
        "Experience breathtaking mountain views and beautiful landscapes.",
      image: "/images/ella-rock.jpg",
      tag: "Popular",
    },
    {
      name: "Knuckles Mountain Range",
      location: "Central Province, Sri Lanka",
      description: "Explore misty mountains and incredible natural beauty.",
      image: "/images/knuckles.jpg",
      tag: "Adventure",
    },
    {
      name: "Horton Plains",
      location: "Nuwara Eliya, Sri Lanka",
      description: "Discover stunning grasslands and scenic hiking trails.",
      image: "/images/horton-plains.jpg",
      tag: "Nature",
    },
  ];

  const features = [
    {
      icon: <MapPin />,
      title: "Discover Trails",
      description:
        "Find interesting hiking trails and explore new destinations.",
    },
    {
      icon: <Compass />,
      title: "Explore Destinations",
      description:
        "Discover beautiful places and hidden natural attractions.",
    },
    {
      icon: <Backpack />,
      title: "Hiking Preparation",
      description:
        "Get useful information to prepare for your next adventure.",
    },
    {
      icon: <ShieldCheck />,
      title: "Safety Guidelines",
      description:
        "Learn essential safety practices for outdoor activities.",
    },
    {
      icon: <Camera />,
      title: "Share Experiences",
      description:
        "Capture your adventures and share your experiences.",
    },
    {
      icon: <Users />,
      title: "Hiking Community",
      description:
        "Connect with people who share your love for nature.",
    },
  ];

  const guides = [
    {
      title: "Essential Hiking Preparation",
      description:
        "Learn what to pack and how to prepare for a hiking adventure.",
      image: "/images/hiking-guide.jpg",
      icon: <Backpack />,
    },
    {
      title: "Hiking Safety Guidelines",
      description:
        "Understand important safety practices before exploring trails.",
      image: "/images/hiking-safety.jpg",
      icon: <ShieldCheck />,
    },
  ];

  return (
    <div className="website">
      {/* NAVIGATION BAR */}
      <nav className="navbar">
        <a href="#home" className="logo" aria-label="GoHike home">
          <img src="/images/gohike-logo.svg" alt="GoHike Logo" />
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>
            Destinations
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#guides" onClick={() => setMenuOpen(false)}>
            Hiking Guides
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About Us
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <div className="mobile-auth">
            <a href="#join" className="login-link">
              Login
            </a>
            <a href="#join" className="signup-link">
              Sign Up
            </a>
          </div>
        </div>

        <div className="nav-actions">
          <a href="#join" className="login-btn">
            Login
          </a>
          <a href="#join" className="signup-btn">
            Sign Up
          </a>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          type="button"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-label">
            <Leaf size={16} />
            EXPLORE THE BEAUTY OF NATURE
          </span>

          <h1>
            Find Your Path.
            <br />
            Discover Your <span>Adventure.</span>
          </h1>

          <p>
            Discover breathtaking hiking trails, explore hidden destinations,
            and experience the beauty of nature with GoHike.
          </p>

          <div className="hero-buttons">
            <a href="#destinations" className="primary-btn">
              Explore Trails <ArrowRight size={19} />
            </a>
            <a href="#about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-note">
            <Mountain size={19} />
            <span>Your next adventure starts here.</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="introduction section-padding" id="about">
        <div className="intro-image">
          <img
            src="/images/ella-rock.jpg"
            alt="Beautiful mountain hiking destination"
          />

          <div className="image-badge">
            <Mountain size={23} />
            <div>
              <strong>Explore More</strong>
              <span>Experience Nature</span>
            </div>
          </div>
        </div>

        <div className="intro-content">
          <span className="section-label">WELCOME TO GOHIKE</span>

          <h2>
            Discover Nature.
            <br />
            Embrace <span>Adventure.</span>
          </h2>

          <p>
            GoHike is your gateway to exploring the natural world. Whether you
            are an experienced hiker or just beginning your outdoor journey, we
            help you discover amazing trails and prepare for unforgettable
            experiences.
          </p>

          <p>
            From breathtaking mountain landscapes to peaceful nature trails,
            find inspiration for your next adventure with GoHike.
          </p>

          <a href="#destinations" className="text-link">
            Explore Our Destinations <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* ABOUT GOHIKE */}
      <section className="about-details section-padding">
        <div className="section-heading">
          <span className="section-label">GET TO KNOW US</span>
          <h2>More Than Just a Hiking Website</h2>
          <p>
            We are here to make every outdoor journey more meaningful, informed
            and enjoyable.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <Users size={32} />
            <h3>Who We Are</h3>
            <p>
              GoHike is a hiking and outdoor adventure platform created with a
              passion for nature and exploration. We aim to connect hiking
              enthusiasts with beautiful destinations across Sri Lanka while
              providing useful information to help them explore with
              confidence.
            </p>
          </div>

          <div className="about-card">
            <Compass size={32} />
            <h3>Why We Exist</h3>
            <p>
              We believe that discovering nature should be easier and more
              accessible to everyone. Our purpose is to bring hiking
              information, practical preparation resources and outdoor
              inspiration together in one place.
            </p>
          </div>

          <div className="about-card">
            <Star size={32} />
            <h3>What Makes Us Different?</h3>
            <p>
              GoHike goes beyond simply listing hiking destinations. We bring
              together trail information, preparation guides, safety
              recommendations and community experiences to support hikers
              throughout their outdoor journeys.
            </p>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="destinations section-padding" id="destinations">
        <div className="section-heading">
          <span className="section-label">EXPLORE THE OUTDOORS</span>
          <h2>Popular Hiking Destinations</h2>
          <p>
            Discover some of the most beautiful places and scenic hiking
            destinations.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((place) => (
            <div className="destination-card" key={place.name}>
              <div className="destination-image">
                <img src={place.image} alt={place.name} />
                <span className="destination-tag">{place.tag}</span>
              </div>

              <div className="destination-info">
                <div className="destination-location">
                  <MapPin size={15} />
                  {place.location}
                </div>

                <h3>{place.name}</h3>
                <p>{place.description}</p>

                <a href="#guides" className="card-link">
                  Discover More <ArrowRight size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="center-button">
          <a href="#guides" className="outline-btn">
            Explore More Destinations <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features section-padding" id="features">
        <div className="section-heading">
          <span className="section-label">WHAT WE OFFER</span>
          <h2>Everything You Need for Your Adventure</h2>
          <p>
            Explore useful features designed to make your hiking experiences
            easier and more enjoyable.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <a href="#guides" className="feature-link">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* HIKING GUIDES SECTION */}
      <section className="guides section-padding" id="guides">
        <div className="section-heading">
          <span className="section-label">PREPARE FOR YOUR JOURNEY</span>
          <h2>Explore Our Hiking Guides</h2>
          <p>
            Get useful knowledge and guidance before starting your next outdoor
            adventure.
          </p>
        </div>

        <div className="guides-grid">
          {guides.map((guide) => (
            <div className="guide-card" key={guide.title}>
              <div className="guide-image">
                <img src={guide.image} alt={guide.title} />
              </div>

              <div className="guide-content">
                <div className="guide-icon">{guide.icon}</div>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>

                <a href="#join" className="card-link">
                  Read Guide <ArrowRight size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY GOHIKE SECTION */}
      <section className="why-gohike section-padding">
        <div className="why-content">
          <span className="section-label">WHY CHOOSE GOHIKE?</span>

          <h2>
            Your Adventure.
            <br />
            Your Journey.
            <br />
            <span>Your GoHike.</span>
          </h2>

          <p>
            We believe everyone should have the opportunity to explore nature
            and experience the outdoors. GoHike brings useful hiking
            information and inspiration together in one place.
          </p>

          <a href="#destinations" className="primary-btn">
            Start Exploring <ArrowRight size={18} />
          </a>
        </div>

        <div className="why-image">
          <img src="/images/knuckles.jpg" alt="Mountain landscape" />

          <div className="why-floating-card">
            <Star size={23} />
            <div>
              <strong>Explore. Discover. Experience.</strong>
              <span>Make every journey memorable.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section" id="join">
        <div className="cta-content">
          <span>YOUR NEXT ADVENTURE AWAITS</span>
          <h2>Ready to Explore the World?</h2>
          <p>
            Discover amazing destinations, find your next hiking trail, and
            make unforgettable memories with GoHike.
          </p>

          <a href="#destinations" className="cta-btn">
            Explore GoHike <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-about">
            <a href="#home" className="footer-logo" aria-label="GoHike home">
              <img src="/images/gohike-logo.svg" alt="GoHike Logo" />
            </a>

            <p>
              Discover nature, explore new destinations, and embrace every
              adventure with GoHike.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#destinations">Destinations</a>
            <a href="#features">Features</a>
            <a href="#guides">Hiking Guides</a>
          </div>

          <div className="footer-links">
            <h3>About</h3>
            <a href="#about">About GoHike</a>
            <a href="#features">Our Services</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>
              Have a question, suggestion or an adventure to share? We would
              love to hear from you.
            </p>

            <div className="contact-detail">
              <Users size={18} />
              <div>
                <strong>GoHike</strong>
                <span> (Thisandi Rajapaksha)</span>
              </div>
            </div>

            <div className="contact-detail">
              <Mail size={18} />
              <a href="mailto:infigohike@gmail.com">
                infigohike@gmail.com
              </a>
            </div>

            <div className="contact-detail">
              <Phone size={18} />
              <a href="tel:+94703504806">+94 70 350 4806</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GoHike. All Rights Reserved.</p>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
