import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doctors } from '../data/mockData'
import { saveAppointment, isTimeSlotAvailable } from '../utils/storage'
import { useToast } from '../context/ToastContext'
import AppointmentForm from '../components/AppointmentForm'
import './Booking.css'

function Booking() {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const { showError, showSuccess } = useToast()
  const [doctor, setDoctor] = useState(null)

  useEffect(() => {
    // Find the doctor by ID
    const foundDoctor = doctors.find(d => d.id === parseInt(doctorId))
    if (foundDoctor) {
      setDoctor(foundDoctor)
    } else {
      // If doctor not found, redirect to doctors page
      showError('Doctor not found')
      navigate('/doctors')
    }
  }, [doctorId, navigate, showError])

  const handleFormSubmit = (formData) => {
    // Double-check time slot availability before saving
    if (!isTimeSlotAvailable(doctor.id, formData.date, formData.time)) {
      showError('This time slot has been booked. Please select another time.')
      return
    }

    try {
      // Save appointment to localStorage
      const appointmentId = saveAppointment({
        ...formData,
        doctor: doctor
      })
      
      // Store in sessionStorage for confirmation page
      const appointmentData = {
        ...formData,
        doctor: doctor,
        appointmentId
      }
      sessionStorage.setItem('appointmentData', JSON.stringify(appointmentData))
      
      showSuccess('Appointment booked successfully!')
      // Navigate to confirmation page
      navigate('/confirmation')
    } catch (error) {
      showError('Failed to book appointment. Please try again.')
    }
  }

  if (!doctor) {
    return (
      <div className="booking">
        <div className="container">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="booking">
      <div className="container">
        <div className="booking-content">
          <div className="doctor-summary">
            <h2>Doctor Information</h2>
            <div className="doctor-summary-card">
              <div className="doctor-summary-image">{doctor.image}</div>
              <div className="doctor-summary-info">
                <h3>{doctor.name}</h3>
                <p><strong>Specialization:</strong> {doctor.specialization}</p>
                <p><strong>Qualification:</strong> {doctor.qualification}</p>
                <p><strong>Experience:</strong> {doctor.experience}</p>
                <p><strong>Hospital:</strong> {doctor.hospital}</p>
                <p><strong>Availability:</strong> {doctor.availability}</p>
              </div>
            </div>
          </div>
          <div className="form-section">
            <AppointmentForm doctor={doctor} onSubmit={handleFormSubmit} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Booking

