import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import API from "../Services/api";
import "./Home.css";

function Home() {
  const [selectedService, setSelectedService] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  // DIRECT LOGOUT - No confirmation modal
  const handleLogout = async () => {
    try {
      // Show loading state
      setLoading(true);
      
      // Call logout API
      await API.post("/logout", {}, { withCredentials: true });
      
      // Clear all stored data
      localStorage.clear();
      sessionStorage.clear();
      
      // Clear user state
      setUser(null);
      
      // Force full page redirect to login
      window.location.href = "/";
      
    } catch (err) {
      console.error("Logout failed:", err);
      // Even if API fails, clear everything and redirect
      localStorage.clear();
      sessionStorage.clear();
      setUser(null);
      window.location.href = "/";
    }
  };

  // AUTH CHECK
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await API.get("/dashboard", { withCredentials: true });
        setUser(res.data.user);
        setLoading(false);
      } catch (err) {
        if (err.response?.status === 401) {
          window.location.href = "/";
        } else {
          setLoading(false);
        }
      }
    };

    checkAuth();
  }, []);

  // Smooth Scroll for Hash Links
  useEffect(() => {
    if (!loading && user && location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location, loading, user]);

  // Services Data
  const services = [
    {
      id: 1,
      title: "Alsadat",
      img: "/alsadat.jpg",
      desc: "Alsadat Marriage Hall.",
      address: "Leo PlayLand Building, Major Muhammad Ali Shaheed Rd, Quetta",
      link: "https://www.facebook.com/p/Al-Sadaat-Community-Hall-100064090746000/",
    },
    {
      id: 2,
      title: "Milak",
      img: "/milak.webp",
      desc: "Milak Marriage Hall.",
      address: "Quetta Cantonment near Musa Checkpost",
      link: "https://www.facebook.com/milakhall/",
    },
    {
      id: 3,
      title: "Shalkot",
      img: "/Shalkot-Marriage-Hall-Quetta.webp",
      desc: "Shalkot Marriage Hall.",
      address: "Sabzal Rd, Quetta",
      link: "https://shalkot.com/",
    },
    {
      id: 4,
      title: "Grand Kababish",
      img: "/gran_kababish.jpg",
      desc: "Grand Kababish.",
      address: "Airport Rd, Quetta",
      link: "https://www.facebook.com/",
    },
    {
      id: 5,
      title: "Serena",
      img: "/serena.jpg",
      desc: "Serena Hotel Quetta",
      address: "Shahrah-e Zarghun Road, Quetta",
      link: "https://www.serenahotels.com/quetta?sraleli",
    },
    {
      id: 6,
      title: "MashAllah",
      img: "/MashaAllah.jpg",
      desc: "MashaAllah Marriage Hall Quetta",
      address: "Main Shaheed Mujtaba Rd, Hazara Town, Quetta",
      link: "https://www.facebook.com/p/Mashallah-Marriage-Hall-100067663662040/",
    },
    {
      id: 7,
      title: "Pegasus",
      img: "/pegasus.jpg",
      desc: "Pegasus Club Quetta",
      address: "62G4+HW5, Blue avenue Quetta",
      link: "https://www.facebook.com/pegasusclubqta/",
    },
    {
      id: 8,
      title: "Usmania",
      img: "/Usmania.jpg",
      desc: "Usmania Restaurant Quetta",
      address:
        "old Pishin Stop, Khojak Rd, near University Law College, Model Town, Quetta",
      link: "https://www.facebook.com/UsmaniaRestaurantQuetta/",
    },
  ];

  const testimonials = [
    {
      name: "Random User",
      location: "Hazara Town, Quetta",
      text: "Best marriage hall experience in Quetta! Everything was perfectly organized from start to finish. Highly recommended!",
      rating: 5,
    },
    {
      name: "Random User",
      location: "Cantt Area, Quetta",
      text: "Serena Hall was beautiful and the team helped us with everything.",
      rating: 5,
    },
    {
      name: "Random User",
      location: "Airport Road, Quetta",
      text: "Grand Kababish arrangement was outstanding. Food quality and service were top class.",
      rating: 5,
    },
    {
      name: "Random User",
      location: "Sabzal Road, Quetta",
      text: "Shalkot Marriage Hall was perfect for our big event. Very professional team and amazing decoration.",
      rating: 4,
    },
    {
      name: "Random User",
      location: "Model Town, Quetta",
      text: "Usmania Restaurant + Hall combination worked wonderfully. Guests were very happy with the arrangements.",
      rating: 5,
    },
  ];

  // Auto Scrolling Testimonials
  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <div className="loading">Unauthorized</div>;

  return (
    <div className="home-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <img src="/logo.png" alt="Ai Event Planner" className="logo" />
        </div>

        <p className="greeting">Hi, {user?.username}</p>

        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#services">Venues</a>
          </li>
          <li>
            <a href="#whyus">Why Us</a>
          </li>
          <li>
            <a href="#testimonials">Ratings & Reviews</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
        </ul>

        {/* DIRECT LOGOUT BUTTON - No modal */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Create Timeless <span className="highlight">Memories</span>
          </h1>
          <p className="hero-subtitle">
            Handpicked premium venues • Expert planning • Unforgettable
            celebrations
          </p>

          <div className="hero-buttons">
            <a href="#services" className="btn primary">
              Explore Venues
            </a>
            <button
              className="btn secondary"
              onClick={() => navigate("/chatbot")}
            >
              AI Event Planner
            </button>
          </div>

          <div className="trust-badges">
            <div>🏆  Most Trusted Event Planner</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services">
        <h2>Premium Venues in Quetta</h2>
        <div className="services-grid">
          {services.map((s) => (
            <div
              key={s.id}
              className="service-card"
              onClick={() => setSelectedService(s)}
            >
              <div className="card-img">
                <img src={s.img} alt={s.title} />
                <div className="card-overlay">Quick View</div>
              </div>
              <div className="card-info">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <p className="address">{s.address}</p>
                <button className="book-btn">Book This Venue</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="whyus" className="whyus">
        <h2>Why Families Choose Us</h2>
        <div className="whyus-grid">
          {[
            {
              icon: "🌟",
              title: "Curated Venues",
              desc: "Only the finest and most reliable halls & hotels",
            },
            
            {
              icon: "🎉",
              title: "Complete Coordination",
              desc: "Venue, catering, — everything handled",
            },
            {
              icon: "🛡️",
              title: "Transparent & Secure",
              desc: "No hidden fees. Trusted by everyone",
            },
          ].map((item, i) => (
            <div key={i} className="whyus-card">
              <div className="whyus-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="testimonials">
        <h2>Ratings & Reviews</h2>
        <div className="testimonials-container">
          <div
            className="testimonials-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((t, index) => (
              <div key={index} className="testimonial-card">
                <div className="stars">{"★".repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-advanced">
        <div className="about-container">
          <div className="about-left">
            <span className="about-tag">ABOUT US</span>

            <h2>AI-Powered Event Planning for Every Celebration</h2>

            <p>
              Ai Event Planner is a modern event management platform that
              simplifies the process of finding the perfect venue for weddings,
              engagements, birthday parties, corporate events, and family
              gatherings.
            </p>

            <p>
              Our intelligent recommendation system analyzes your guest count,
              budget, and preferred location to instantly recommend the most
              suitable venues, helping you save both time and money.
            </p>

            <div className="about-features">
              <div className="feature">
                <span>✔</span>
                <p>AI-Based Venue Recommendations</p>
              </div>

              <div className="feature">
                <span>✔</span>
                <p>Budget-Friendly Event Planning</p>
              </div>

              <div className="feature">
                <span>✔</span>
                <p>Trusted Venues</p>
              </div>

              <div className="feature">
                <span>✔</span>
                <p>Fast, Secure & Easy</p>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="stats-card">
              <h2>100+</h2>
              <p>Verified Venues</p>
            </div>

            <div className="stats-card">
              <h2>500+</h2>
              <p>Happy Customers</p>
            </div>

            <div className="stats-card">
              <h2>24/7</h2>
              <p>AI Assistant Support</p>
            </div>

            <div className="stats-card">
              <h2>4.9 ★</h2>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP */}
      {selectedService && (
        <div className="popup-overlay" onClick={() => setSelectedService(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <div className="popup-left">
              <img
                src={selectedService.img}
                alt={selectedService.title}
                className="popup-image"
              />
            </div>

            <div className="popup-right">
              <h2>{selectedService.title}</h2>
              <p className="popup-description">{selectedService.desc}</p>
              <div className="popup-info">
                <p>
                  <span>📍</span>
                  {selectedService.address}
                </p>
                <p>
                  <span>🌐</span>
                  Official Venue Page
                </p>
              </div>
              <div className="popup-buttons">
                <a
                  href={selectedService.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="popup-contact-btn"
                >
                  Contact Venue
                </a>
                <button
                  className="popup-close-btn"
                  onClick={() => setSelectedService(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING CHATBOT */}
      <button
        className="floating-chatbot"
        onClick={() => navigate("/chatbot")}
        title="Open AI Event Planner"
      >
        💬
      </button>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <img
              src="/logo.png"
              alt="Ai Event Planner"
              className="footer-logo"
            />
            <p>
              Premium Event Planning Platform. Making your special
              moments unforgettable.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#services">Venues</a>
              <a href="#whyus">Why Us</a>
              <a href="#testimonials">Ratings & Reviews</a>
              <a href="#about">About</a>
            </div>
            <div>
              <h4>Services</h4>
              <a href="#">Marriage Halls</a>
              <a href="#">Hotels & Resorts</a>
              <a href="#">Catering</a>
              <a href="#">Full Event Planning</a>
            </div>
            <div>
              <h4>Contact</h4>
              <p>info@Aieventplanner.com</p>
              <p>+92 300 0000000</p>
              <p>Quetta, Balochistan</p>
            </div>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTwitter />
              </a>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Ai Event Planner. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;