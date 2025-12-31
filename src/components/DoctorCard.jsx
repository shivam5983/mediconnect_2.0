import React from 'react'
import { Link } from 'react-router-dom'
import './DoctorCard.css'

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <div className="doctor-image">{doctor.image}</div>
      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-specialization">{doctor.specialization}</p>
        <p className="doctor-qualification">{doctor.qualification}</p>
        <p className="doctor-experience">Experience: {doctor.experience}</p>
        <p className="doctor-hospital">{doctor.hospital}</p>
        <p className="doctor-availability">Available: {doctor.availability}</p>
        <p className="doctor-description">{doctor.description}</p>
        <Link 
          to={`/booking/${doctor.id}`} 
          className="book-appointment-btn"
        >
          Book Appointment
        </Link>
      </div>
    </div>
  )
}

export default DoctorCard

