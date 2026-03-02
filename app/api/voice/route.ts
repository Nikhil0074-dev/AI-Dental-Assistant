import { NextRequest, NextResponse } from 'next/server'
import { buildInitialGreeting, buildTwiML, verifyTwilioSignature } from '@/lib/twilio'
import { parseIntent, findOrCreatePatient, createAppointmentFromIntent } from '@/lib/intentParser'
import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'

// Session storage for conversation context (in production, use Redis or database)
const sessionStore = new Map<string, any>()

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const callSid = formData.get('CallSid') as string
    const speechResult = formData.get('SpeechResult') as string
    const digits = formData.get('Digits') as string

    // Initialize session
    let session = sessionStore.get(callSid)
    if (!session) {
      session = {
        id: callSid,
        step: 'greeting',
        patientId: null,
        conversationHistory: [],
        bookingData: {},
      }
      sessionStore.set(callSid, session)
    }

    // Handle initial call
    if (!speechResult && session.step === 'greeting') {
      const twiml = buildInitialGreeting()
      return new NextResponse(twiml, {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    // Process user's speech
    if (speechResult) {
      // Add to conversation history
      session.conversationHistory.push({ role: 'user', content: speechResult })

      // Parse intent
      const intentResult = await parseIntent(speechResult)
      
      // Add AI response to history
      session.conversationHistory.push({ 
        role: 'assistant', 
        content: intentResult.response_text 
      })

      // Log the call
      await prisma.callLog.create({
        data: {
          callSid,
          patientId: session.patientId,
          transcript: speechResult,
          intent: intentResult.intent,
          actionTaken: intentResult.action_required ? { 
            action: intentResult.action_type,
            entities: intentResult.entities 
          } : null,
        },
      })

      // Handle different intents
      let responseText = intentResult.response_text

      switch (intentResult.intent) {
        case 'book_appointment':
          // Handle booking flow
          const entities = intentResult.entities
          
          // Check if we need more information
          if (!entities.phoneNumber && !session.patientId) {
            responseText = "I'd be happy to help you book an appointment. First, may I have your phone number?"
            session.step = 'getting_phone'
          } else if (!entities.date) {
            responseText = "What date would you prefer for your appointment?"
            session.step = 'getting_date'
          } else if (!entities.time) {
            responseText = `What time works best for you on ${entities.date}?`
            session.step = 'getting_time'
          } else if (!entities.dentist) {
            responseText = "Would you prefer to see any specific dentist?"
            session.step = 'getting_dentist'
          } else {
            // All info collected, create appointment
            const dentist = await prisma.dentist.findFirst({
              where: { name: { contains: entities.dentist as string } },
            })
            
            if (dentist && session.patientId) {
              const result = await createAppointmentFromIntent(
                session.patientId,
                dentist.id,
                entities.date as string,
                entities.time as string,
                entities.procedure as string
              )
              responseText = result.success 
                ? `Your appointment has been booked for ${entities.date} at ${entities.time}. You'll receive a confirmation SMS shortly. Thank you!`
                : result.message
            } else {
              responseText = "I'm having trouble finding the dentist. Let me transfer you to our staff."
              session.step = 'transfer'
            }
          }
          break

        case 'cancel_appointment':
          responseText = "I'll help you cancel your appointment. Could you please provide your appointment details?"
          session.step = 'cancel_appointment'
          break

        case 'check_availability':
          responseText = "Let me check our availability for you. What date would you like to check?"
          session.step = 'check_availability'
          break

        case 'emergency':
          responseText = "I understand this is an emergency. Please hold while I connect you with our emergency dental line."
          session.step = 'transfer'
          break

        case 'transfer_human':
          session.step = 'transfer'
          responseText = "One moment please, I'll transfer you to our staff."
          break

        case 'goodbye':
          session.step = 'end'
          responseText = "Thank you for calling Smile Dental Clinic. Have a great day!"
          break
      }

      // Store updated session
      sessionStore.set(callSid, session)

      // Generate TwiML response
      const twiml = buildTwiML(responseText)
      return new NextResponse(twiml, {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    // Default response
    const twiml = buildTwiML("I didn't catch that. Could you please repeat?")
    return new NextResponse(twiml, {
      headers: { 'Content-Type': 'text/xml' },
    })

  } catch (error) {
    console.error('Voice API error:', error)
    const twiml = buildTwiML("I'm sorry, something went wrong. Please call back later.")
    return new NextResponse(twiml, {
      headers: { 'Content-Type': 'text/xml' },
    })
  }
}

// Handle GET requests (Twilio webhook verification)
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    status: 'ok', 
    message: 'AI Voice Dental Assistant is running',
    timestamp: new Date().toISOString(),
  })
}
