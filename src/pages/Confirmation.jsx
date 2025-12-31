import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAppointmentById } from '../utils/storage'
import './Confirmation.css'

function Confirmation() {
  const navigate = useNavigate()
  const [appointmentData, setAppointmentData] = useState(null)

  useEffect(() => {
    // Try to get appointment from sessionStorage first (for new bookings)
    const sessionData = sessionStorage.getItem('appointmentData')
    if (sessionData) {
      const data = JSON.parse(sessionData)
      setAppointmentData(data)
      // Optionally clear sessionStorage after displaying
      // sessionStorage.removeItem('appointmentData')
    } else {
      // If no session data, try to get from URL params (for direct access)
      const urlParams = new URLSearchParams(window.location.search)
      const appointmentId = urlParams.get('id')
      if (appointmentId) {
        const storedAppointment = getAppointmentById(appointmentId)
        if (storedAppointment) {
          setAppointmentData(storedAppointment)
        } else {
          navigate('/')
        }
      } else {
        // If no appointment data, redirect to home
        navigate('/')
      }
    }
  }, [navigate])

  const handleBackToHome = () => {
    sessionStorage.removeItem('appointmentData')
    navigate('/')
  }

  if (!appointmentData) {
    return (
      <div className="confirmation">
        <div className="container">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  const { doctor, patientName, email, phone, date, time, reason, appointmentId } = appointmentData

  return (
    <div className="confirmation">
      <div className="container">
        <div className="confirmation-card">
          <div className="success-icon">✅</div>
          <h1>Appointment Confirmed!</h1>
          <p className="confirmation-message">
            Your appointment has been successfully booked. Please arrive 10 minutes before your scheduled time.
          </p>

          <div className="appointment-details">
            <h2>Appointment Details</h2>
            
            <div className="detail-section">
              <h3>Appointment ID</h3>
              <p className="appointment-id">{appointmentId}</p>
            </div>

            <div className="detail-section">
              <h3>Doctor Information</h3>
              <div className="doctor-detail-card">
                <div className="doctor-detail-image">{doctor.image}</div>
                <div>
                  <p><strong>Name:</strong> {doctor.name}</p>
                  <p><strong>Specialization:</strong> {doctor.specialization}</p>
                  <p><strong>Hospital:</strong> {doctor.hospital}</p>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3>Patient Information</h3>
              <p><strong>Name:</strong> {patientName}</p>
              <p><strong>Email:</strong> {email}</p>
              <p><strong>Phone:</strong> {phone}</p>
            </div>

            <div className="detail-section">
              <h3>Appointment Schedule</h3>
              <p><strong>Date:</strong> {new Date(date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
              <p><strong>Time:</strong> {time}</p>
            </div>

            <div className="detail-section">
              <h3>Reason for Visit</h3>
              <p>{reason}</p>
            </div>
          </div>

          <div className="confirmation-actions">
            <button onClick={handleBackToHome} className="home-button">
              Back to Home
            </button>
            <button onClick={() => navigate('/appointments')} className="appointments-button">
              View My Appointments
            </button>
            <button onClick={() => navigate('/doctors')} className="doctors-button">
              Book Another Appointment
            </button>
          </div>

          <div className="confirmation-note">
            <p><strong>Note:</strong> You will receive a confirmation email shortly. Please keep your Appointment ID for reference.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Confirmation

