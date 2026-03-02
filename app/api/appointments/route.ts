import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendAppointmentConfirmation } from '@/lib/twilio'
import { z } from 'zod'

// Validation schema for creating appointment
const createAppointmentSchema = z.object({
  patientId: z.string().uuid(),
  dentistId: z.string().uuid(),
  appointmentDate: z.string().datetime(),
  notes: z.string().optional(),
})

// GET /api/appointments - List all appointments
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const dentistId = searchParams.get('dentistId')
    const patientId = searchParams.get('patientId')
    const date = searchParams.get('date')

    const where: Record<string, unknown> = {}

    if (status) {
      where.status = status
    }
    if (dentistId) {
      where.dentistId = dentistId
    }
    if (patientId) {
      where.patientId = patientId
    }
    if (date) {
      const startDate = new Date(date)
      startDate.setHours(0, 0, 0, 0)
      const endDate = new Date(date)
      endDate.setHours(23, 59, 59, 999)
      where.appointmentDate = {
        gte: startDate,
        lte: endDate,
      }
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        patient: true,
        dentist: true,
      },
      orderBy: {
        appointmentDate: 'asc',
      },
    })

    return NextResponse.json(appointments)
  } catch (error) {
    console.error('Error fetching appointments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    )
  }
}

// POST /api/appointments - Create new appointment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validation = createAppointmentSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    const { patientId, dentistId, appointmentDate, notes } = validation.data

    // Check if slot is available
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        dentistId,
        appointmentDate: {
          gte: new Date(new Date(appointmentDate).getTime() - 30 * 60 * 1000),
          lt: new Date(new Date(appointmentDate).getTime() + 30 * 60 * 1000),
        },
        status: 'scheduled',
      },
    })

    if (existingAppointment) {
      return NextResponse.json(
        { error: 'This time slot is already booked' },
        { status: 409 }
      )
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        dentistId,
        appointmentDate: new Date(appointmentDate),
        notes,
        status: 'scheduled',
      },
      include: {
        patient: true,
        dentist: true,
      },
    })

    // Send SMS confirmation
    if (appointment.patient.phoneNumber) {
      await sendAppointmentConfirmation(
        appointment.patient.phoneNumber,
        appointment.patient.fullName,
        appointment.appointmentDate,
        appointment.dentist.name
      )
    }

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error('Error creating appointment:', error)
    return NextResponse.json(
      { error: 'Failed to create appointment' },
      { status: 500 }
    )
  }
}
