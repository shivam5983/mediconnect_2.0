import React, { useState, useEffect } from 'react'
import { timeSlots } from '../data/mockData'
import { isTimeSlotAvailable } from '../utils/storage'
import './AppointmentForm.css'

function AppointmentForm({ doctor, onSubmit }) {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    reason: ''
  })
  const [errors, setErrors] = useState({})
  const [availableSlots, setAvailableSlots] = useState(timeSlots)

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0]
  
  // Get date 30 days from now for max date
  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)
  const maxDateStr = maxDate.toISOString().split('T')[0]

  // Update available slots when date changes
  useEffect(() => {
    if (formData.date && doctor) {
      const filteredSlots = timeSlots.filter(slot => 
        isTimeSlotAvailable(doctor.id, formData.date, slot)
      )
      setAvailableSlots(filteredSlots)
      
      // If current selected time is not available, clear it
      if (formData.time && !filteredSlots.includes(formData.time)) {
        setFormData(prev => ({ ...prev, time: '' }))
      }
    } else {
      setAvailableSlots(timeSlots)
    }
  }, [formData.date, doctor])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required'
    } else if (formData.patientName.trim().length < 2) {
      newErrors.patientName = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date'
    } else {
      const selectedDate = new Date(formData.date)
      const todayDate = new Date()
      todayDate.setHours(0, 0, 0, 0)
      if (selectedDate < todayDate) {
        newErrors.date = 'Please select a future date'
      }
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time slot'
    } else if (formData.date && doctor && !isTimeSlotAvailable(doctor.id, formData.date, formData.time)) {
      newErrors.time = 'This time slot is already booked. Please select another time.'
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Please mention the reason for visit'
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = 'Reason must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Book Appointment with {doctor.name}</h2>
      
      <div className="form-group">
        <label htmlFor="patientName">Patient Name *</label>
        <input
          type="text"
          id="patientName"
          name="patientName"
          value={formData.patientName}
          onChange={handleChange}
          className={errors.patientName ? 'error' : ''}
          placeholder="Enter patient's full name"
        />
        {errors.patientName && <span className="error-message">{errors.patientName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
          placeholder="Enter your email"
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? 'error' : ''}
          placeholder="Enter 10-digit phone number"
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="date">Appointment Date *</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={today}
          max={maxDateStr}
          className={errors.date ? 'error' : ''}
        />
        {errors.date && <span className="error-message">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="time">Time Slot *</label>
        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className={errors.time ? 'error' : ''}
          disabled={!formData.date}
        >
          <option value="">
            {formData.date ? 'Select a time slot' : 'Please select a date first'}
          </option>
          {availableSlots.length > 0 ? (
            availableSlots.map((slot, index) => (
              <option key={index} value={slot}>{slot}</option>
            ))
          ) : (
            <option value="" disabled>No available slots for this date</option>
          )}
        </select>
        {errors.time && <span className="error-message">{errors.time}</span>}
        {formData.date && availableSlots.length < timeSlots.length && (
          <span className="info-message">
            {timeSlots.length - availableSlots.length} slot(s) already booked for this date
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="reason">Reason for Visit *</label>
        <textarea
          id="reason"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          className={errors.reason ? 'error' : ''}
          placeholder="Briefly describe the reason for your visit"
          rows="4"
        />
        {errors.reason && <span className="error-message">{errors.reason}</span>}
      </div>

      <button type="submit" className="submit-btn">
        Confirm Appointment
      </button>
    </form>
  )
}

export default AppointmentForm

