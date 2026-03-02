'use client'

import { useState } from 'react'
import { Calendar, Search, Filter, Plus, MoreVertical, Clock, User, CheckCircle, XCircle } from 'lucide-react'

const mockAppointments = [
  { id: '1', patient: 'John Doe', dentist: 'Dr. Sarah Sharma', date: '2024-03-15', time: '10:00 AM', status: 'scheduled', procedure: 'Cleaning' },
  { id: '2', patient: 'Jane Smith', dentist: 'Dr. Michael Chen', date: '2024-03-15', time: '11:30 AM', status: 'scheduled', procedure: 'Braces Consultation' },
  { id: '3', patient: 'Robert Williams', dentist: 'Dr. Emily Johnson', date: '2024-03-15', time: '2:00 PM', status: 'scheduled', procedure: 'Teeth Whitening' },
  { id: '4', patient: 'Maria Garcia', dentist: 'Dr. Sarah Sharma', date: '2024-03-15', time: '3:30 PM', status: 'completed', procedure: 'Checkup' },
  { id: '5', patient: 'David Lee', dentist: 'Dr. Michael Chen', date: '2024-03-16', time: '9:00 AM', status: 'scheduled', procedure: 'Follow-up' },
  { id: '6', patient: 'Lisa Brown', dentist: 'Dr. Emily Johnson', date: '2024-03-16', time: '10:30 AM', status: 'canceled', procedure: 'Root Canal' },
]

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredAppointments = mockAppointments.filter(apt => {
    const matchesSearch = apt.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.dentist.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Appointments</h1>
          <p className="text-secondary-600">Manage your clinic appointments</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary inline-flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          New Appointment
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-secondary-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input w-auto"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="canceled">Canceled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="card overflow-hidden">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Dentist</th>
                <th>Date & Time</th>
                <th>Procedure</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-primary-600">
                          {appointment.patient.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="font-medium">{appointment.patient}</span>
                    </div>
                  </td>
                  <td>{appointment.dentist}</td>
                  <td>
                    <div className="flex items-center text-secondary-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {appointment.date} at {appointment.time}
                    </div>
                  </td>
                  <td>{appointment.procedure}</td>
                  <td>
                    <span className={`badge ${
                      appointment.status === 'scheduled' ? 'badge-info' :
                      appointment.status === 'completed' ? 'badge-success' :
                      'badge-error'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <button className="p-2 hover:bg-secondary-100 rounded-lg">
                      <MoreVertical className="w-5 h-5 text-secondary-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
