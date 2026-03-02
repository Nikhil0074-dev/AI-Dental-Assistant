// Intent Parser - Extract structured information from user messages
import { processDentalAIConversation, getFAQResponse } from './openai'
import { prisma } from './prisma'

export interface ParsedIntent {
  intent: string
  entities: {
    date?: string
    time?: string
    dentist?: string
    procedure?: string
    patientName?: string
    phoneNumber?: string
    reason?: string
  }
  response_text: string
  action_required: boolean
  action_type: string
}

// Parse and process user intent
export async function parseIntent(userMessage: string): Promise<ParsedIntent> {
  try {
    // Use AI to process the conversation
    const result = await processDentalAIConversation(userMessage)
    return result as ParsedIntent
  } catch (error) {
    console.error('Intent parsing error:', error)
    return {
      intent: 'unclear',
      entities: {},
      response_text: "I'm sorry, I didn't quite understand that. Could you please repeat?",
      action_required: false,
      action_type: 'none',
    }
  }
}

// Check dentist availability
export async function checkDentistAvailability(
  dentistId?: string,
  date?: string,
  timeSlot?: string
): Promise<{ available: boolean; slots?: string[] }> {
  try {
    // If no specific date, return next available dates
    if (!date) {
      const nextWeek = new Date()
      nextWeek.setDate(nextWeek.getDate() + 7)
      
      const dentists = dentistId 
        ? await prisma.dentist.findMany({ where: { id: dentistId } })
        : await prisma.dentist.findMany()
      
      return {
        available: dentists.length > 0,
        slots: dentists.map(d => d.name),
      }
    }

    // Check specific date
    const appointmentDate = new Date(date)
    const dayOfWeek = appointmentDate.toLocaleDateString('en-US', { weekday: 'lowercase' })
    
    // Get existing appointments for that day
    const existingAppointments = await prisma.appointment.findMany({
      where: {
        appointmentDate: {
          gte: new Date(appointmentDate.setHours(0, 0, 0, 0)),
          lt: new Date(appointmentDate.setHours(23, 59, 59, 999)),
        },
        status: 'scheduled',
      },
    })

    // Simple availability check (9 AM - 5 PM, 1-hour slots)
    const allSlots = [
      '09:00', '10:00', '11:00', '12:00',
      '13:00', '14:00', '15:00', '16:00'
    ]
    
    const bookedSlots = existingAppointments.map(a => 
      a.appointmentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    )

    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot))

    return {
      available: availableSlots.length > 0,
      slots: availableSlots,
    }
  } catch (error) {
    console.error('Availability check error:', error)
    return { available: false }
  }
}

// Find or create patient
export async function findOrCreatePatient(
  phoneNumber: string,
  name?: string
): Promise<{ id: string; name: string; isNew: boolean }> {
  try {
    // Check if patient exists
    let patient = await prisma.patient.findUnique({
      where: { phoneNumber },
    })

    if (patient) {
      return { id: patient.id, name: patient.fullName, isNew: false }
    }

    // Create new patient if not found
    if (name) {
      patient = await prisma.patient.create({
        data: {
          fullName: name,
          phoneNumber,
        },
      })
      return { id: patient.id, name: patient.fullName, isNew: true }
    }

    return { id: '', name: '', isNew: false }
  } catch (error) {
    console.error('Patient lookup error:', error)
    throw error
  }
}

// Create appointment from AI intent
export async function createAppointmentFromIntent(
  patientId: string,
  dentistId: string,
  date: string,
  time: string,
  notes?: string
): Promise<{ success: boolean; appointmentId?: string; message: string }> {
  try {
    // Parse date and time
    const [hours, minutes] = time.split(':').map(Number)
    const appointmentDate = new Date(date)
    appointmentDate.setHours(hours, minutes, 0, 0)

    // Check if slot is available
    const existing = await prisma.appointment.findFirst({
      where: {
        dentistId,
        appointmentDate: {
          gte: new Date(appointmentDate.getTime() - 30 * 60 * 1000),
          lt: new Date(appointmentDate.getTime() + 30 * 60 * 1000),
        },
        status: 'scheduled',
      },
    })

    if (existing) {
      return { success: false, message: 'This time slot is already booked. Please choose another time.' }
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        dentistId,
        appointmentDate,
        status: 'scheduled',
        notes: notes || 'Booked via AI Voice Assistant',
      },
    })

    return { 
      success: true, 
      appointmentId: appointment.id, 
      message: 'Your appointment has been successfully booked!' 
    }
  } catch (error) {
    console.error('Appointment creation error:', error)
    return { success: false, message: 'Failed to create appointment. Please try again.' }
  }
}

// Cancel appointment
export async function cancelAppointment(
  appointmentId: string
): Promise<{ success: boolean; message: string }> {
  try {
    await prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: 'canceled' },
    })
    return { success: true, message: 'Your appointment has been canceled.' }
  } catch (error) {
    console.error('Appointment cancellation error:', error)
    return { success: false, message: 'Failed to cancel appointment.' }
  }
}

// Generate AI response based on intent
export async function generateAIResponse(
  intent: string,
  entities: Record<string, unknown>
): Promise<string> {
  // Handle FAQ intents
  if (intent.startsWith('faq_')) {
    const topic = entities.procedure as string | undefined
    return getFAQResponse(intent, topic)
  }

  // Handle booking flow responses
  if (intent === 'book_appointment') {
    const date = entities.date as string | undefined
    const time = entities.time as string | undefined
    const dentist = entities.dentist as string | undefined
    
    if (!date) {
      return "I'd be happy to help you book an appointment. What date would you prefer?"
    }
    if (!time) {
      return `What time works best for you on ${date}? We have slots available in the morning and afternoon.`
    }
    if (!dentist) {
      return 'Would you prefer to see any specific dentist?'
    }
    return `Perfect! Let me confirm: You want to book an appointment on ${date} at ${time} with ${dentist}. Should I proceed with booking?`
  }

  // Default responses
  const defaultResponses: Record<string, string> = {
    greeting: "Hello! Welcome to Smile Dental Clinic. How can I assist you today?",
    goodbye: "Thank you for calling Smile Dental Clinic. Have a great day!",
    emergency: "For dental emergencies, please visit your nearest emergency dental clinic or call 911. Would you like me to transfer you to our staff?",
    transfer_human: "One moment please, I'll transfer you to one of our staff members.",
  }

  return defaultResponses[intent] || "I'm here to help! Could you please provide more details?"
}
