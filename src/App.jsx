import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import DoctorListing from './pages/DoctorListing'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import AppointmentHistory from './pages/AppointmentHistory'
import './App.css'

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/doctors" element={<DoctorListing />} />
              <Route path="/booking/:doctorId" element={<Booking />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/appointments" element={<AppointmentHistory />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ToastProvider>
  )
}

export default App

