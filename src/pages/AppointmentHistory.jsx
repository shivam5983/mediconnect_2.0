import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUpcomingAppointments, getPastAppointments, deleteAppointment } from '../utils/storage'
import { useToast } from '../context/ToastContext'
import './AppointmentHistory.css'

function AppointmentHistory() {
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()
  const [upcomingAppointments, setUpcomingAppointments] = useState([])
  const [pastAppointments, setPastAppointments] = useState([])
  const [activeTab, setActiveTab] = useState('upcoming')

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = () => {
    setUpcomingAppointments(getUpcomingAppointments())
    setPastAppointments(getPastAppointments())
  }

  const handleCancelAppointment = (appointmentId, patientName) => {
    if (window.confirm(`Are you sure you want to cancel the appointment for ${patientName}?`)) {
      const success = deleteAppointment(appointmentId)
      if (success) {
        showSuccess('Appointment cancelled successfully')
        loadAppointments()
      } else {
        showError('Failed to cancel appointment. Please try again.')
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const renderAppointmentCard = (appointment) => {
    const { doctor, patientName, email, phone, date, time, reason, appointmentId, status } = appointment
    const isPast = new Date(date) < new Date() || status === 'cancelled'

    return (
      <div key={appointmentId} className={`appointment-card ${isPast ? 'past' : ''}`}>
        <div className="appointment-header">
          <div className="appointment-id-badge">
            <span className="id-label">ID:</span>
            <span className="id-value">{appointmentId}</span>
          </div>
          {status === 'cancelled' && (
            <span className="status-badge cancelled">Cancelled</span>
          )}
          {!isPast && status === 'confirmed' && (
            <span className="status-badge confirmed">Confirmed</span>
          )}
        </div>

        <div className="appointment-body">
          <div className="doctor-info-section">
            <div className="doctor-avatar">{doctor.image}</div>
            <div className="doctor-details">
              <h3>{doctor.name}</h3>
              <p className="specialization">{doctor.specialization}</p>
              <p className="hospital">{doctor.hospital}</p>
            </div>
          </div>

          <div className="appointment-details-section">
            <div className="detail-row">
              <span className="detail-label">📅 Date:</span>
              <span className="detail-value">{formatDate(date)}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">⏰ Time:</span>
              <span className="detail-value">{time}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">👤 Patient:</span>
              <span className="detail-value">{patientName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">📧 Email:</span>
              <span className="detail-value">{email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">📱 Phone:</span>
              <span className="detail-value">{phone}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">💬 Reason:</span>
              <span className="detail-value">{reason}</span>
            </div>
          </div>
        </div>

        {!isPast && status === 'confirmed' && (
          <div className="appointment-actions">
            <button
              className="cancel-btn"
              onClick={() => handleCancelAppointment(appointmentId, patientName)}
            >
              Cancel Appointment
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="appointment-history">
      <div className="container">
        <h1 className="page-title">My Appointments</h1>
        <p className="page-subtitle">Manage your upcoming and past appointments</p>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming ({upcomingAppointments.length})
          </button>
          <button
            className={`tab ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past ({pastAppointments.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'upcoming' ? (
          <div className="appointments-section">
            {upcomingAppointments.length > 0 ? (
              <div className="appointments-grid">
                {upcomingAppointments.map(renderAppointmentCard)}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📅</div>
                <h3>No Upcoming Appointments</h3>
                <p>You don't have any upcoming appointments. Book one now!</p>
                <button
                  className="book-now-btn"
                  onClick={() => navigate('/doctors')}
                >
                  Book Appointment
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="appointments-section">
            {pastAppointments.length > 0 ? (
              <div className="appointments-grid">
                {pastAppointments.map(renderAppointmentCard)}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No Past Appointments</h3>
                <p>Your appointment history will appear here.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AppointmentHistory

