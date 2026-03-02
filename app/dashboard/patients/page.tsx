'use client'

import { useState } from 'react'
import { Users, Search, Plus, MoreVertical, Phone, Mail, Calendar } from 'lucide-react'

const mockPatients = [
  { id: '1', name: 'John Doe', phone: '+1 (234) 567-890', email: 'john.doe@email.com', lastVisit: '2024-03-10', appointments: 5 },
  { id: '2', name: 'Jane Smith', phone: '+1 (234) 567-891', email: 'jane.smith@email.com', lastVisit: '2024-03-08', appointments: 3 },
  { id: '3', name: 'Robert Williams', phone: '+1 (234) 567-892', email: 'robert.w@email.com', lastVisit: '2024-02-28', appointments: 8 },
  { id: '4', name: 'Maria Garcia', phone: '+1 (234) 567-893', email: 'maria.garcia@email.com', lastVisit: '2024-03-15', appointments: 2 },
  { id: '5', name: 'David Lee', phone: '+1 (234) 567-894', email: 'david.lee@email.com', lastVisit: '2024-01-15', appointments: 12 },
]

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  )

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Patients</h1>
          <p className="text-secondary-600">Manage your patient database</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary inline-flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Patient
        </button>
      </div>

      {/* Search */}
      <div className="card p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
          <input
            type="text"
            placeholder="Search patients by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary-600">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900">{patient.name}</h3>
                  <p className="text-sm text-secondary-500">{patient.appointments} appointments</p>
                </div>
              </div>
              <button className="p-2 hover:bg-secondary-100 rounded-lg">
                <MoreVertical className="w-5 h-5 text-secondary-400" />
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center text-sm text-secondary-600">
                <Phone className="w-4 h-4 mr-2 text-secondary-400" />
                {patient.phone}
              </div>
              <div className="flex items-center text-sm text-secondary-600">
                <Mail className="w-4 h-4 mr-2 text-secondary-400" />
                {patient.email}
              </div>
              <div className="flex items-center text-sm text-secondary-600">
                <Calendar className="w-4 h-4 mr-2 text-secondary-400" />
                Last visit: {patient.lastVisit}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-secondary-100 flex space-x-2">
              <button className="flex-1 btn-secondary text-sm py-2">View Details</button>
              <button className="flex-1 btn-primary text-sm py-2">Book Appointment</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
