// Date helper functions
import { format, parseISO, isValid, addDays, startOfDay, endOfDay, isBefore, isAfter } from 'date-fns'

// Format date for API/database
export function formatDateForDB(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'yyyy-MM-dd')
}

// Format time for display
export function formatTimeString(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const date = new Date()
  date.setHours(hours, minutes, 0, 0)
  return format(date, 'h:mm a')
}

// Parse natural language date
export function parseNaturalDate(input: string): Date | null {
  const today = new Date()
  const lower = input.toLowerCase()

  // Handle "today", "tomorrow"
  if (lower.includes('today')) return today
  if (lower.includes('tomorrow')) return addDays(today, 1)

  // Handle day names
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  for (let i = 0; i < dayNames.length; i++) {
    if (lower.includes(dayNames[i])) {
      const targetDay = i
      const currentDay = today.getDay()
      let daysUntil = targetDay - currentDay
      if (daysUntil <= 0) daysUntil += 7
      return addDays(today, daysUntil)
    }
  }

  // Handle "next week"
  if (lower.includes('next week')) {
    return addDays(today, 7)
  }

  // Try parsing as date
  const parsed = new Date(input)
  if (isValid(parsed)) return parsed

  return null
}

// Parse natural language time
export function parseNaturalTime(input: string): string | null {
  const lower = input.toLowerCase()

  // Morning times
  if (lower.includes('morning') || lower.includes('am')) {
    if (lower.includes('early')) return '09:00'
    if (lower.includes('late')) return '11:00'
    return '10:00'
  }

  // Afternoon times
  if (lower.includes('afternoon') || lower.includes('pm')) {
    if (lower.includes('early')) return '13:00'
    if (lower.includes('late')) return '15:00'
    return '14:00'
  }

  // Evening
  if (lower.includes('evening')) return '17:00'

  // Specific times
  const timeMatch = input.match(/(\d{1,2}):?(\d{2})?\s*(am|pm)?/i)
  if (timeMatch) {
    let hours = parseInt(timeMatch[1])
    const minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0
    const period = timeMatch[3]?.toLowerCase()

    if (period === 'pm' && hours !== 12) hours += 12
    if (period === 'am' && hours === 12) hours = 0

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
  }

  return null
}

// Check if date is in the past
export function isDateInPast(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date
  return isBefore(startOfDay(d), startOfDay(new Date()))
}

// Check if date is today
export function isToday(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date
  const today = new Date()
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  )
}

// Get date range for a week
export function getWeekDates(startDate: Date = new Date()): Date[] {
  const dates: Date[] = []
  for (let i = 0; i < 7; i++) {
    dates.push(addDays(startDate, i))
  }
  return dates
}

// Format appointment date for display
export function formatAppointmentDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, "EEEE, MMMM d, yyyy 'at' h:mm a")
}
