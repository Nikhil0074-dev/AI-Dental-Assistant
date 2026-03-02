'use client'

import { Calendar, Users, Phone, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react'

// Mock data for demonstration
const stats = [
  {
    name: 'Today\'s Appointments',
    value: '12',
    change: '+2',
    changeType: 'increase',
    icon: Calendar,
    color: 'primary',
  },
  {
    name: 'Total Patients',
    value: '248',
    change: '+18',
    changeType: 'increase',
    icon: Users,
    color: 'green',
  },
  {
    name: 'Calls Today',
    value: '34',
    change: '+5',
    changeType: 'increase',
    icon: Phone,
    color: 'purple',
  },
  {
    name: 'AI Booking Rate',
    value: '78%',
    change: '+12%',
    changeType: 'increase',
    icon: TrendingUp,
    color: 'orange',
  },
]

const recentAppointments = [
  {
    id: '1',
    patient: 'John Doe',
    dentist: 'Dr. Sarah Sharma',
    time: '10:00 AM',
    status: 'scheduled',
    procedure: 'Cleaning',
  },
  {
    id: '2',
    patient: 'Jane Smith',
    dentist: 'Dr. Michael Chen',
    time: '11:30 AM',
    status: 'scheduled',
    procedure: 'Braces Consultation',
  },
  {
    id: '3',
    patient: 'Robert Williams',
    dentist: 'Dr. Emily Johnson',
    time: '2:00 PM',
    status: 'scheduled',
    procedure: 'Teeth Whitening',
  },
  {
    id: '4',
    patient: 'Maria Garcia',
    dentist: 'Dr. Sarah Sharma',
    time: '3:30 PM',
    status: 'completed',
    procedure: 'Checkup',
  },
]

const recentCalls = [
  {
    id: '1',
    patient: 'David Lee',
    time: '9:15 AM',
    intent: 'book_appointment',
    duration: '2:30',
  },
  {
    id: '2',
    patient: 'Unknown',
    time: '9:45 AM',
    intent: 'faq_timings',
    duration: '1:15',
  },
  {
    id: '3',
    patient: 'Sarah Connor',
    time: '10:30 AM',
    intent: 'emergency',
    duration: '0:45',
  },
]

export default function DashboardPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-600">Welcome back! Here's your clinic overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <span className={`text-sm font-medium ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-secondary-900 mb-1">{stat.value}</div>
            <div className="text-sm text-secondary-500">{stat.name}</div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="card">
          <div className="p-6 border-b border-secondary-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-secondary-900">Today's Appointments</h2>
              <a href="/dashboard/appointments" className="text-sm text-primary-600 hover:text-primary-700">
                View All
              </a>
            </div>
          </div>
          <div className="divide-y divide-secondary-100">
            {recentAppointments.map((appointment) => (
              <div key={appointment.id} className="p-4 flex items-center justify-between hover:bg-secondary-50">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-600">
                      {appointment.patient.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-secondary-900">{appointment.patient}</div>
                    <div className="text-sm text-secondary-500">{appointment.procedure}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-secondary-900">{appointment.time}</div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    appointment.status === 'scheduled' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Calls */}
        <div className="card">
          <div className="p-6 border-b border-secondary-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-secondary-900">Recent AI Calls</h2>
              <a href="/dashboard/calls" className="text-sm text-primary-600 hover:text-primary-700">
                View All
              </a>
            </div>
          </div>
          <div className="divide-y divide-secondary-100">
            {recentCalls.map((call) => (
              <div key={call.id} className="p-4 flex items-center justify-between hover:bg-secondary-50">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-secondary-900">{call.patient}</div>
                    <div className="text-sm text-secondary-500 capitalize">{call.intent.replace('_', ' ')}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-sm text-secondary-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {call.duration}
                  </div>
                  <div className="text-xs text-secondary-400">{call.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-secondary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="card p-4 flex items-center space-x-3 hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary-600" />
            </div>
            <span className="font-medium text-secondary-700">New Appointment</span>
          </button>
          <button className="card p-4 flex items-center space-x-3 hover:border-green-300 transition-colors">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium text-secondary-700">Add Patient</span>
          </button>
          <button className="card p-4 flex items-center space-x-3 hover:border-purple-300 transition-colors">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium text-secondary-700">Test Voice AI</span>
          </button>
        </div>
      </div>
    </div>
  )
}
