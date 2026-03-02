import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getNextAvailableSlots } from '@/utils/availabilityChecker'
import { z } from 'zod'

// Validation schema for creating dentist
const createDentistSchema = z.object({
  name: z.string().min(1),
  specialization: z.string().optional(),
  availabilitySchedule: z.record(z.object({
    start: z.string(),
    end: z.string(),
  })).optional(),
})

// GET /api/dentists - List all dentists
export async function GET(request: NextRequest) {
  try {
    const dentists = await prisma.dentist.findMany({
      include: {
        _count: {
          select: { appointments: true },
        },
      },
      orderBy: { name: 'asc' },
    })

    // Add next available slots to each dentist
    const dentistsWithAvailability = await Promise.all(
      dentists.map(async (dentist) => {
        const nextSlots = await getNextAvailableSlots(dentist.id, 7, 3)
        return {
          ...dentist,
          nextAvailable: nextSlots,
        }
      })
    )

    return NextResponse.json(dentistsWithAvailability)
  } catch (error) {
    console.error('Error fetching dentists:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dentists' },
      { status: 500 }
    )
  }
}

// POST /api/dentists - Create new dentist
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validation = createDentistSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    const { name, specialization, availabilitySchedule } = validation.data

    // Create dentist
    const dentist = await prisma.dentist.create({
      data: {
        name,
        specialization,
        availabilitySchedule,
      },
    })

    return NextResponse.json(dentist, { status: 201 })
  } catch (error) {
    console.error('Error creating dentist:', error)
    return NextResponse.json(
      { error: 'Failed to create dentist' },
      { status: 500 }
    )
  }
}
