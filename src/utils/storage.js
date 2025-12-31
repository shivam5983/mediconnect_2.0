// Utility functions for managing appointments in localStorage

const STORAGE_KEY = 'mediconnect_appointments'

/**
 * Get all appointments from localStorage
 * @returns {Array} Array of appointment objects
 */
export const getAppointments = () => {
  try {
    const appointments = localStorage.getItem(STORAGE_KEY)
    return appointments ? JSON.parse(appointments) : []
  } catch (error) {
    console.error('Error reading appointments from localStorage:', error)
    return []
  }
}

/**
 * Save an appointment to localStorage
 * @param {Object} appointmentData - Appointment data to save
 * @returns {string} Generated appointment ID
 */
export const saveAppointment = (appointmentData) => {
  try {
    const appointments = getAppointments()
    const appointmentId = `APT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const appointment = {
      ...appointmentData,
      appointmentId,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    }
    appointments.push(appointment)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
    return appointmentId
  } catch (error) {
    console.error('Error saving appointment to localStorage:', error)
    throw error
  }
}

/**
 * Delete an appointment by ID
 * @param {string} appointmentId - Appointment ID to delete
 * @returns {boolean} True if deleted successfully
 */
export const deleteAppointment = (appointmentId) => {
  try {
    const appointments = getAppointments()
    const filteredAppointments = appointments.filter(
      apt => apt.appointmentId !== appointmentId
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredAppointments))
    return true
  } catch (error) {
    console.error('Error deleting appointment from localStorage:', error)
    return false
  }
}

/**
 * Get appointment by ID
 * @param {string} appointmentId - Appointment ID
 * @returns {Object|null} Appointment object or null
 */
export const getAppointmentById = (appointmentId) => {
  try {
    const appointments = getAppointments()
    return appointments.find(apt => apt.appointmentId === appointmentId) || null
  } catch (error) {
    console.error('Error getting appointment by ID:', error)
    return null
  }
}

/**
 * Check if a time slot is available for a doctor on a specific date
 * @param {number} doctorId - Doctor ID
 * @param {string} date - Date string (YYYY-MM-DD)
 * @param {string} time - Time slot string
 * @returns {boolean} True if available
 */
export const isTimeSlotAvailable = (doctorId, date, time) => {
  try {
    const appointments = getAppointments()
    return !appointments.some(apt => 
      apt.doctor.id === doctorId &&
      apt.date === date &&
      apt.time === time &&
      apt.status === 'confirmed'
    )
  } catch (error) {
    console.error('Error checking time slot availability:', error)
    return true // Default to available if error
  }
}

/**
 * Get upcoming appointments (future dates)
 * @returns {Array} Array of upcoming appointments
 */
export const getUpcomingAppointments = () => {
  try {
    const appointments = getAppointments()
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    return appointments
      .filter(apt => {
        const appointmentDate = new Date(apt.date)
        appointmentDate.setHours(0, 0, 0, 0)
        return appointmentDate >= today && apt.status === 'confirmed'
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  } catch (error) {
    console.error('Error getting upcoming appointments:', error)
    return []
  }
}

/**
 * Get past appointments
 * @returns {Array} Array of past appointments
 */
export const getPastAppointments = () => {
  try {
    const appointments = getAppointments()
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    return appointments
      .filter(apt => {
        const appointmentDate = new Date(apt.date)
        appointmentDate.setHours(0, 0, 0, 0)
        return appointmentDate < today || apt.status === 'cancelled'
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  } catch (error) {
    console.error('Error getting past appointments:', error)
    return []
  }
}

