import React, { useState } from 'react'
import { doctors } from '../data/mockData'
import DoctorCard from '../components/DoctorCard'
import './DoctorListing.css'

function DoctorListing() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('')

  // Get unique specializations
  const specializations = ['All', ...new Set(doctors.map(doctor => doctor.specialization))]

  // Filter doctors based on search and specialization
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialization = selectedSpecialization === '' || 
                                 selectedSpecialization === 'All' ||
                                 doctor.specialization === selectedSpecialization
    return matchesSearch && matchesSpecialization
  })

  return (
    <div className="doctor-listing">
      <div className="container">
        <h1 className="page-title">Find Your Doctor</h1>
        <p className="page-subtitle">Browse our list of experienced healthcare professionals</p>

        {/* Search and Filter Section */}
        <div className="search-filter-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by doctor name or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          <div className="filter-box">
            <label htmlFor="specialization">Filter by Specialization:</label>
            <select
              id="specialization"
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="filter-select"
            >
              {specializations.map((spec, index) => (
                <option key={index} value={spec === 'All' ? '' : spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="doctors-grid">
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No doctors found matching your criteria. Please try a different search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorListing

