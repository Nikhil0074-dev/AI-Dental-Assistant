import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { checkAvailability, getNextAvailableSlots } from '@/utils/availabilityChecker'
import { z } from 'zod'

// GET /api/dentists/[id] - Get single dentist
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const dentist = await prisma.dentist.findUnique({
      where: { id: params.id },
      include: {
        appointments: {
          take: 10,
          orderBy: { appointmentDate: 'desc' },
        },
        _count: {
          select: { appointments: true },
        },
      },
    })

    if (!dentist) {
      return NextResponse.json(
        { error: 'Dentist not found' },
        { status: 404 }
      )
    }

    // Get availability
    const nextSlots = await getNextAvailableSlots(dentist.id, 7, 5)

    return NextResponse.json({
      ...dentist,
      nextAvailable: nextSlots,
    })
  } catch (error) {
    console.error('Error fetching dentist:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dentist' },
      { status: 500 }
    )
  }
}

// PUT /api/dentists/[id] - Update dentist
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const updateSchema = z.object({
      name: z.string().min(1).optional(),
      specialization: z.string().optional(),
      availabilitySchedule: z.record(z.object({
        start: z.string(),
        end: z.string(),
      })).optional(),
    })

    const validation = updateSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    // Check if dentist exists
    const existing = await prisma.dentist.findUnique({
      where: { id: params.id },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Dentist not found' },
        { status: 404 }
      )
    }

    const dentist = await prisma.dentist.update({
      where: { id: params.id },
      data: validation.data,
    })

    return NextResponse.json(dentist)
  } catch (error) {
    console.error('Error updating dentist:', error)
    return NextResponse.json(
      { error: 'Failed to update dentist' },
      { status: 500 }
    )
  }
}

// DELETE /api/dentists/[id] - Delete dentist
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const existing = await prisma.dentist.findUnique({
      where: { id: params.id },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Dentist not found' },
        { status: 404 }
      )
    }

    await prisma.dentist.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Dentist deleted successfully' })
  } catch (error) {
    console.error('Error deleting dentist:', error)
    return NextResponse.json(
      { error: 'Failed to delete dentist' },
      { status: 500 }
    )
  }
}
