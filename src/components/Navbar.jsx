import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🏥</span>
          <span className="logo-text">MediConnect</span>
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/doctors" className="navbar-link">Doctors</Link>
          </li>
          <li className="navbar-item">
            <Link to="/appointments" className="navbar-link">My Appointments</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

