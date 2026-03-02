'use client'

import { useState } from 'react'
import { Phone, Search, Clock, User, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react'

const mockCalls = [
  { id: '1', patient: 'John Doe', phone: '+1 (234) 567-890', time: '2024-03-15 09:15', intent: 'book_appointment', duration: '2:30', status: 'completed' },
  { id: '2', patient: 'Unknown', phone: '+1 (234) 567-891', time: '2024-03-15 09:45', intent: 'faq_timings', duration: '1:15', status: 'completed' },
  { id: '3', patient: 'Sarah Connor', phone: '+1 (234) 567-892', time: '2024-03-15 10:30', intent: 'emergency', duration: '0:45', status: 'transferred' },
  { id: '4', patient: 'David Lee', phone: '+1 (234) 567-893', time: '2024-03-15 11:00', intent: 'cancel_appointment', duration: '1:45', status: 'completed' },
  { id: '5', patient: 'Unknown', phone: '+1 (234) 567-894', time: '2024-03-15 11:30', intent: 'faq_cost', duration: '2:00', status: 'completed' },
  { id: '6', patient: 'Maria Garcia', phone: '+1 (234) 567-895', time: '2024-03-15 12:00', intent: 'book_appointment', duration: '3:15', status: 'completed' },
]

const getIntentIcon = (intent: string) => {
  switch (intent) {
    case 'emergency':
      return <AlertCircle className="w-5 h-5 text-red-500" />
    case 'book_appointment':
    case 'cancel_appointment':
      return <CheckCircle className="w-5 h-5 text-green-500" />
    default:
      return <HelpCircle className="w-5 h-5 text-blue-500" />
  }
}

const getIntentColor = (intent: string) => {
  switch (intent) {
    case 'emergency':
      return 'bg-red-100 text-red-800'
    case 'book_appointment':
    case 'cancel_appointment':
      return 'bg-green-100 text-green-800'
    case 'faq_timings':
    case 'faq_cost':
    case 'faq_procedure':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function CallsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [intentFilter, setIntentFilter] = useState('all')

  const filteredCalls = mockCalls.filter(call => {
    const matchesSearch = call.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         call.phone.includes(searchTerm)
    const matchesIntent = intentFilter === 'all' || call.intent === intentFilter
    return matchesSearch && matchesIntent
  })

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Call Logs</h1>
        <p className="text-secondary-600">View AI voice assistant call history</p>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search calls..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={intentFilter}
            onChange={(e) => setIntentFilter(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Intents</option>
            <option value="book_appointment">Book Appointment</option>
            <option value="cancel_appointment">Cancel Appointment</option>
            <option value="faq_timings">FAQ - Timings</option>
            <option value="faq_cost">FAQ - Cost</option>
            <option value="emergency">Emergency</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="text-2xl font-bold text-secondary-900">24</div>
          <div className="text-sm text-secondary-500">Total Calls Today</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-green-600">18</div>
          <div className="text-sm text-secondary-500">Successfully Handled</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-blue-600">4</div>
          <div className="text-sm text-secondary-500">FAQ Queries</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-red-600">2</div>
          <div className="text-sm text-secondary-500">Emergencies</div>
        </div>
      </div>

      {/* Calls Table */}
      <div className="card overflow-hidden">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Intent</th>
                <th>Duration</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredCalls.map((call) => (
                <tr key={call.id}>
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Phone className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{call.patient}</div>
                        <div className="text-sm text-secondary-500">{call.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center space-x-2">
                      {getIntentIcon(call.intent)}
                      <span className={`badge ${getIntentColor(call.intent)}`}>
                        {call.intent.replace('_', ' ')}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center text-secondary-600">
                      <Clock className="w-4 h-4 mr-1" />
                      {call.duration}
                    </div>
                  </td>
                  <td className="text-secondary-600">{call.time}</td>
                  <td>
                    <span className={`badge ${call.status === 'transferred' ? 'badge-warning' : 'badge-success'}`}>
                      {call.status}
                    </span>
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
