// Availability checker for dental appointments
import { prisma } from '@/lib/prisma'
import { addMinutes, format, parse, isWithinInterval, isBefore, isAfter } from 'date-fns'

export interface TimeSlot {
  start: string
  end: string
  available: boolean
}

export interface DayAvailability {
  date: string
  slots: TimeSlot[]
}

// Default clinic hours
const CLINIC_HOURS = {
  start: '09:00',
  end: '17:00',
  slotDuration: 30, // minutes
}

// Get dentist's availability schedule
async function getDentistSchedule(dentistId: string) {
  const dentist = await prisma.dentist.findUnique({
    where: { id: dentistId },
  })
  return dentist?.availabilitySchedule as Record<string, { start: string; end: string }> | null
}

// Get all appointments for a dentist on a specific date
async function getAppointmentsForDate(dentistId: string, date: Date) {
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  
  const endOfDay = new Date(date)
  endOfDay.setHours(23, 59, 59, 999)

  return prisma.appointment.findMany({
    where: {
      dentistId,
      appointmentDate: {
        gte: startOfDay,
        lte: endOfDay,
      },
      status: {
        in: ['scheduled', 'completed'],
      },
    },
    select: {
      appointmentDate: true,
    },
  })
}

// Check if a time slot is within working hours
function isWithinWorkingHours(time: string, start: string, end: string): boolean {
  const slotTime = parse(time, 'HH:mm', new Date())
  const startTime = parse(start, 'HH:mm', new Date())
  const endTime = parse(end, 'HH:mm', new Date())
  
  return !isBefore(slotTime, startTime) && isBefore(slotTime, endTime)
}

// Generate time slots for a day
function generateTimeSlots(start: string, end: string, duration: number): string[] {
  const slots: string[] = []
  let current = parse(start, 'HH:mm', new Date())
  const endTime = parse(end, 'HH:mm', new Date())
  
  while (isBefore(current, endTime)) {
    slots.push(format(current, 'HH:mm'))
    current = addMinutes(current, duration)
  }
  
  return slots
}

// Check availability for a specific dentist on a specific date
export async function checkAvailability(
  dentistId: string,
  date: Date
): Promise<DayAvailability> {
  const schedule = await getDentistSchedule(dentistId)
  const dayName = format(date, 'EEEE').toLowerCase()
  
  // Get working hours for the day
  let startHour = CLINIC_HOURS.start
  let endHour = CLINIC_HOURS.end
  
  if (schedule && schedule[dayName]) {
    startHour = schedule[dayName].start
    endHour = schedule[dayName].end
  } else if (!schedule) {
    // Clinic closed on this day
    return {
      date: format(date, 'yyyy-MM-dd'),
      slots: [],
    }
  }
  
  // Generate all possible slots
  const allSlots = generateTimeSlots(startHour, endHour, CLINIC_HOURS.slotDuration)
  
  // Get existing appointments
  const appointments = await getAppointmentsForDate(dentistId, date)
  const bookedTimes = appointments.map(a => format(a.appointmentDate, 'HH:mm'))
  
  // Mark slots as available or booked
  const slots: TimeSlot[] = allSlots.map(slot => ({
    start: slot,
    end: format(addMinutes(parse(slot, 'HH:mm', new Date()), CLINIC_HOURS.slotDuration), 'HH:mm'),
    available: !bookedTimes.includes(slot),
  }))
  
  return {
    date: format(date, 'yyyy-MM-dd'),
    slots,
  }
}

// Get next available appointments
export async function getNextAvailableSlots(
  dentistId: string,
  daysAhead: number = 7,
  limit: number = 5
): Promise<Array<{ date: Date; time: string }>> {
  const availableSlots: Array<{ date: Date; time: string }> = []
  const today = new Date()
  
  for (let i = 0; i < daysAhead && availableSlots.length < limit; i++) {
    const checkDate = new Date(today)
    checkDate.setDate(today.getDate() + i)
    
    const availability = await checkAvailability(dentistId, checkDate)
    
    for (const slot of availability.slots) {
      if (slot.available) {
        availableSlots.push({
          date: checkDate,
          time: slot.start,
        })
        
        if (availableSlots.length >= limit) break
      }
    }
  }
  
  return availableSlots
}

// Check if a specific slot is available
export async function isSlotAvailable(
  dentistId: string,
  date: Date,
  time: string
): Promise<boolean> {
  const appointments = await getAppointmentsForDate(dentistId, date)
  const requestedTime = parse(time, 'HH:mm', date)
  
  for (const appointment of appointments) {
    const appointmentStart = new Date(appointment.appointmentDate)
    const appointmentEnd = addMinutes(appointmentStart, CLINIC_HOURS.slotDuration)
    
    if (
      isWithinInterval(requestedTime, { start: appointmentStart, end: appointmentEnd }) ||
      requestedTime.getTime() === appointmentStart.getTime()
    ) {
      return false
    }
  }
  
  return true
}

// Get all dentists with their availability
export async function getAllDentistsWithAvailability() {
  const dentists = await prisma.dentist.findMany()
  
  const result = await Promise.all(
    dentists.map(async (dentist) => {
      const nextSlots = await getNextAvailableSlots(dentist.id, 7, 3)
      return {
        ...dentist,
        nextAvailable: nextSlots,
      }
    })
  )
  
  return result
}
