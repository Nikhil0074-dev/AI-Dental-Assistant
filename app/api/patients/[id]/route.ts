import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

// Validation schema for updating patient
const updatePatientSchema = z.object({
  fullName: z.string().min(1).optional(),
  phoneNumber: z.string().min(10).optional(),
  email: z.string().email().optional(),
  dateOfBirth: z.string().optional(),
})

// GET /api/patients/[id] - Get single patient
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: params.id },
      include: {
        appointments: {
          orderBy: { appointmentDate: 'desc' },
          include: {
            dentist: true,
          },
        },
        callLogs: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        _count: {
          select: { appointments: true, callLogs: true },
        },
      },
    })

    if (!patient) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(patient)
  } catch (error) {
    console.error('Error fetching patient:', error)
    return NextResponse.json(
      { error: 'Failed to fetch patient' },
      { status: 500 }
    )
  }
}

// PUT /api/patients/[id] - Update patient
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validation = updatePatientSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    const { fullName, phoneNumber, email, dateOfBirth } = validation.data

    // Check if patient exists
    const existing = await prisma.patient.findUnique({
      where: { id: params.id },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      )
    }

    // Check if phone number is already taken by another patient
    if (phoneNumber && phoneNumber !== existing.phoneNumber) {
      const phoneExists = await prisma.patient.findUnique({
        where: { phoneNumber },
      })
      if (phoneExists) {
        return NextResponse.json(
          { error: 'Phone number already in use' },
          { status: 409 }
        )
      }
    }

    // Update patient
    const patient = await prisma.patient.update({
      where: { id: params.id },
      data: {
        ...(fullName && { fullName }),
        ...(phoneNumber && { phoneNumber }),
        ...(email !== undefined && { email }),
        ...(dateOfBirth && { dateOfBirth: new Date(dateOfBirth) }),
      },
    })

    return NextResponse.json(patient)
  } catch (error) {
    console.error('Error updating patient:', error)
    return NextResponse.json(
      { error: 'Failed to update patient' },
      { status: 500 }
    )
  }
}

// DELETE /api/patients/[id] - Delete patient
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check if patient exists
    const existing = await prisma.patient.findUnique({
      where: { id: params.id },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      )
    }

    // Delete patient (cascades to appointments and call logs)
    await prisma.patient.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Patient deleted successfully' })
  } catch (error) {
    console.error('Error deleting patient:', error)
    return NextResponse.json(
      { error: 'Failed to delete patient' },
      { status: 500 }
    )
  }
}
