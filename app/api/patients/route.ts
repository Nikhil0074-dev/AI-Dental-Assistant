import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

// Validation schema for creating patient
const createPatientSchema = z.object({
  fullName: z.string().min(1),
  phoneNumber: z.string().min(10),
  email: z.string().email().optional(),
  dateOfBirth: z.string().optional(),
})

// GET /api/patients - List all patients
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search')

    const where: Record<string, unknown> = {}

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { phoneNumber: { contains: search } },
        { email: { contains: search, mode: 'insensitive' } },
      ]
    }

    const patients = await prisma.patient.findMany({
      where,
      include: {
        appointments: {
          take: 5,
          orderBy: { appointmentDate: 'desc' },
        },
        _count: {
          select: { appointments: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(patients)
  } catch (error) {
    console.error('Error fetching patients:', error)
    return NextResponse.json(
      { error: 'Failed to fetch patients' },
      { status: 500 }
    )
  }
}

// POST /api/patients - Create new patient
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validation = createPatientSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    const { fullName, phoneNumber, email, dateOfBirth } = validation.data

    // Check if patient with same phone number exists
    const existingPatient = await prisma.patient.findUnique({
      where: { phoneNumber },
    })

    if (existingPatient) {
      return NextResponse.json(
        { error: 'Patient with this phone number already exists' },
        { status: 409 }
      )
    }

    // Create patient
    const patient = await prisma.patient.create({
      data: {
        fullName,
        phoneNumber,
        email,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      },
    })

    return NextResponse.json(patient, { status: 201 })
  } catch (error) {
    console.error('Error creating patient:', error)
    return NextResponse.json(
      { error: 'Failed to create patient' },
      { status: 500 }
    )
  }
}
