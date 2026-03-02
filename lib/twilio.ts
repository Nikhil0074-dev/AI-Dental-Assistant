import twilio from 'twilio'

// Initialize Twilio client
const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const phoneNumber = process.env.TWILIO_PHONE_NUMBER

// Create Twilio client only if credentials are available
export const twilioClient = accountSid && authToken ? twilio(accountSid, authToken) : null

// Get Twilio phone number
export const getTwilioPhoneNumber = () => phoneNumber

// TwiML Response builder
export function buildTwiMLResponse(message: string, voice?: string): string {
  const voiceConfig = voice || 'Polly.Joanna-Neural'
  return `
<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather 
    input="speech" 
    timeout="5" 
    speechTimeout="auto" 
    language="en-US"
    action="/api/voice/gather"
    method="POST"
    enhanced="true"
  >
    <Say voice="${voiceConfig}">${message}</Say>
  </Gather>
  <Say voice="${voiceConfig}">${message}</Say>
  <Redirect>/api/voice</Redirect>
</Response>
`.trim()
}

// Simple response without Gather
export function buildSimpleTwiML(message: string, voice?: string): string {
  const voiceConfig = voice || 'Polly.Joanna-Neural'
  return `
<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="${voiceConfig}">${message}</Say>
</Response>
`.trim()
}

// Build TwiML with Gather (for back-and-forth conversation)
export function buildTwiML(message: string, voice?: string): string {
  const voiceConfig = voice || 'Polly.Joanna-Neural'
  return `
<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather 
    input="speech" 
    timeout="5" 
    speechTimeout="auto" 
    language="en-US"
    action="/api/voice"
    method="POST"
    enhanced="true"
  >
    <Say voice="${voiceConfig}">${message}</Say>
  </Gather>
  <Say voice="${voiceConfig}">${message}</Say>
</Response>
`.trim()
}

// Build TwiML for initial greeting
export function buildInitialGreeting(): string {
  return buildTwiMLResponse(
    "Hello! Thank you for calling Smile Dental Clinic. I'm DentaAI, your virtual dental assistant. How may I help you today?"
  )
}

// Send SMS notification
export async function sendSMSNotification(to: string, message: string): Promise<boolean> {
  if (!twilioClient || !phoneNumber) {
    console.warn('Twilio client not initialized. SMS not sent.')
    return false
  }

  try {
    await twilioClient.messages.create({
      body: message,
      from: phoneNumber,
      to: to,
    })
    return true
  } catch (error) {
    console.error('Failed to send SMS:', error)
    return false
  }
}

// Send appointment confirmation SMS
export async function sendAppointmentConfirmation(
  phoneNumber: string,
  patientName: string,
  appointmentDate: Date,
  dentistName: string
): Promise<boolean> {
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  const message = `Hi ${patientName}, your dental appointment has been confirmed! 

📅 Date: ${formattedDate}
⏰ Time: ${formattedTime}
👨‍⚕️ Dentist: ${dentistName}

Reply CANCEL to cancel or call us to reschedule. Thank you for choosing Smile Dental Clinic!`

  return sendSMSNotification(phoneNumber, message)
}

// Send appointment reminder SMS
export async function sendAppointmentReminder(
  phoneNumber: string,
  patientName: string,
  appointmentDate: Date,
  dentistName: string
): Promise<boolean> {
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
  const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  const message = `Reminder: Hi ${patientName}, this is a friendly reminder about your dental appointment tomorrow!

📅 ${formattedDate} at ${formattedTime}
👨‍⚕️ ${dentistName}

Please arrive 15 minutes early. Reply HELP if you need assistance.`

  return sendSMSNotification(phoneNumber, message)
}

// Verify Twilio webhook signature
export function verifyTwilioSignature(
  url: string,
  params: Record<string, string>,
  signature: string
): boolean {
  if (!authToken) {
    return true // Skip verification in development
  }

  const isValid = twilio.validateRequest(
    authToken,
    signature,
    url,
    params
  )
  return isValid
}
