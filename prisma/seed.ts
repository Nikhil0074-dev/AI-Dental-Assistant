import { PrismaClient } from '@prisma/client'
import { v4 as uuidv4 } from 'uuid'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create dentists
  const dentists = await Promise.all([
    prisma.dentist.create({
      data: {
        id: uuidv4(),
        name: 'Dr. Sarah Sharma',
        specialization: 'General Dentistry',
        availabilitySchedule: {
          monday: { start: '09:00', end: '17:00' },
          tuesday: { start: '09:00', end: '17:00' },
          wednesday: { start: '09:00', end: '17:00' },
          thursday: { start: '09:00', end: '17:00' },
          friday: { start: '09:00', end: '15:00' },
        },
      },
    }),
    prisma.dentist.create({
      data: {
        id: uuidv4(),
        name: 'Dr. Michael Chen',
        specialization: 'Orthodontics',
        availabilitySchedule: {
          monday: { start: '10:00', end: '18:00' },
          tuesday: { start: '10:00', end: '18:00' },
          wednesday: { start: '10:00', end: '18:00' },
          thursday: { start: '10:00', end: '18:00' },
        },
      },
    }),
    prisma.dentist.create({
      data: {
        id: uuidv4(),
        name: 'Dr. Emily Johnson',
        specialization: 'Cosmetic Dentistry',
        availabilitySchedule: {
          monday: { start: '08:00', end: '16:00' },
          tuesday: { start: '08:00', end: '16:00' },
          wednesday: { start: '08:00', end: '16:00' },
          thursday: { start: '08:00', end: '16:00' },
          friday: { start: '08:00', end: '12:00' },
        },
      },
    }),
  ])

  console.log(`✅ Created ${dentists.length} dentists`)

  // Create patients
  const patients = await Promise.all([
    prisma.patient.create({
      data: {
        id: uuidv4(),
        fullName: 'John Doe',
        phoneNumber: '+1234567890',
        email: 'john.doe@email.com',
        dateOfBirth: new Date('1985-06-15'),
      },
    }),
    prisma.patient.create({
      data: {
        id: uuidv4(),
        fullName: 'Jane Smith',
        phoneNumber: '+1234567891',
        email: 'jane.smith@email.com',
        dateOfBirth: new Date('1990-03-22'),
      },
    }),
    prisma.patient.create({
      data: {
        id: uuidv4(),
        fullName: 'Robert Williams',
        phoneNumber: '+1234567892',
        email: 'robert.w@email.com',
        dateOfBirth: new Date('1978-11-08'),
      },
    }),
    prisma.patient.create({
      data: {
        id: uuidv4(),
        fullName: 'Maria Garcia',
        phoneNumber: '+1234567893',
        email: 'maria.garcia@email.com',
        dateOfBirth: new Date('1995-01-30'),
      },
    }),
    prisma.patient.create({
      data: {
        id: uuidv4(),
        fullName: 'David Lee',
        phoneNumber: '+1234567894',
        email: 'david.lee@email.com',
        dateOfBirth: new Date('1982-09-12'),
      },
    }),
  ])

  console.log(`✅ Created ${patients.length} patients`)

  // Create appointments
  const now = new Date()
  const appointments = await Promise.all([
    prisma.appointment.create({
      data: {
        patientId: patients[0].id,
        dentistId: dentists[0].id,
        appointmentDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        status: 'scheduled',
        notes: 'Regular checkup',
      },
    }),
    prisma.appointment.create({
      data: {
        patientId: patients[1].id,
        dentistId: dentists[1].id,
        appointmentDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        status: 'scheduled',
        notes: 'Braces consultation',
      },
    }),
    prisma.appointment.create({
      data: {
        patientId: patients[2].id,
        dentistId: dentists[2].id,
        appointmentDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        status: 'scheduled',
        notes: 'Teeth whitening',
      },
    }),
    prisma.appointment.create({
      data: {
        patientId: patients[3].id,
        dentistId: dentists[0].id,
        appointmentDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        status: 'completed',
        notes: 'Root canal treatment - completed successfully',
      },
    }),
    prisma.appointment.create({
      data: {
        patientId: patients[4].id,
        dentistId: dentists[1].id,
        appointmentDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        status: 'scheduled',
        notes: 'Follow-up appointment',
      },
    }),
  ])

  console.log(`✅ Created ${appointments.length} appointments`)

  // Create sample call logs
  const callLogs = await Promise.all([
    prisma.callLog.create({
      data: {
        patientId: patients[0].id,
        callSid: 'CA' + uuidv4().replace(/-/g, '').substring(0, 32),
        transcript: 'Hello, I would like to book an appointment for a cleaning.',
        intent: 'book_appointment',
        actionTaken: { action: 'appointment_created', appointmentId: appointments[0].id },
        duration: 180,
        createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.callLog.create({
      data: {
        patientId: patients[1].id,
        callSid: 'CA' + uuidv4().replace(/-/g, '').substring(0, 32),
        transcript: 'What are your clinic timings on Saturday?',
        intent: 'faq_timings',
        actionTaken: { action: 'information_provided' },
        duration: 120,
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.callLog.create({
      data: {
        patientId: null,
        callSid: 'CA' + uuidv4().replace(/-/g, '').substring(0, 32),
        transcript: 'I have a dental emergency, tooth pain.',
        intent: 'emergency',
        actionTaken: { action: 'transferred_to_human' },
        duration: 60,
        createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
      },
    }),
  ])

  console.log(`✅ Created ${callLogs.length} call logs`)

  // Create clinic settings
  await Promise.all([
    prisma.clinicSettings.create({
      data: {
        key: 'clinic_name',
        value: 'Smile Dental Clinic',
      },
    }),
    prisma.clinicSettings.create({
      data: {
        key: 'clinic_phone',
        value: '+1234567899',
      },
    }),
    prisma.clinicSettings.create({
      data: {
        key: 'clinic_hours',
        value: {
          monday: '9:00 AM - 5:00 PM',
          tuesday: '9:00 AM - 5:00 PM',
          wednesday: '9:00 AM - 5:00 PM',
          thursday: '9:00 AM - 5:00 PM',
          friday: '9:00 AM - 3:00 PM',
          saturday: 'Closed',
          sunday: 'Closed',
        },
      },
    }),
  ])

  console.log('✅ Created clinic settings')
  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
