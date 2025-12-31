import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to MediConnect</h1>
          <p className="hero-subtitle">
            Your trusted platform for booking doctor appointments online
          </p>
          <p className="hero-description">
            Connect with experienced healthcare professionals and schedule your appointments
            with ease. Quality healthcare is just a click away.
          </p>
          <Link to="/doctors" className="cta-button">
            Find a Doctor
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose MediConnect?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Easy Search</h3>
              <p>Find doctors by specialization and availability</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Quick Booking</h3>
              <p>Book appointments in just a few clicks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>24/7 Availability</h3>
              <p>Book appointments anytime, anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Connect with qualified healthcare professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Browse Doctors</h3>
              <p>View our list of qualified doctors and their specializations</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Select Doctor</h3>
              <p>Choose a doctor that matches your healthcare needs</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Book Appointment</h3>
              <p>Fill in your details and select a convenient date and time</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Get Confirmed</h3>
              <p>Receive confirmation and visit the doctor on your scheduled date</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Book Your Appointment?</h2>
          <p>Start your journey to better health today</p>
          <Link to="/doctors" className="cta-button">
            Browse Doctors
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

