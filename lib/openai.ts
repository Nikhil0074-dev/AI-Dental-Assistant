import OpenAI from 'openai'

// Initialize OpenAI client
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// AI System Prompt for Dental Assistant
export const DENTAL_ASSISTANT_SYSTEM_PROMPT = `You are DentaAI, a professional and friendly AI voice assistant for dental clinics.

Your role is to:
1. Greet patients warmly and professionally
2. Understand patient needs through natural conversation
3. Help book, reschedule, or cancel appointments
4. Answer common dental questions
5. Provide clinic information (hours, location, services)
6. Handle emergencies with urgency and transfer to human staff

Key capabilities:
- Book appointments by gathering: preferred date, time, dentist (if specified), and reason for visit
- Check dentist availability
- Answer FAQ about: dental procedures, costs, insurance, after-care
- Transfer to human staff when needed

Conversation guidelines:
- Be polite, empathetic, and professional
- Speak in a natural, conversational manner
- Ask one question at a time
- Confirm details before taking action
- Keep responses concise for voice interaction
- If you don't understand, ask for clarification

Response format - ALWAYS return valid JSON:
{
  "intent": "intent_name",
  "entities": {
    // Any extracted information (date, time, dentist, etc.)
  },
  "response_text": "What you want to say to the patient",
  "action_required": true/false,
  "action_type": "create_appointment|check_availability|transfer|faq_response|none"
}

Available intents:
- book_appointment
- cancel_appointment
- reschedule_appointment
- check_availability
- faq_procedure
- faq_cost
- faq_timings
- faq_insurance
- emergency
- transfer_human
- general_greeting
- goodbye
- unclear

When booking appointments:
- Ask for preferred date
- Ask for preferred time (morning/afternoon/specific time)
- Ask which dentist (if patient has preference)
- Ask for reason/procedure type
- Confirm all details before creating

Handle emergencies:
- If patient reports severe pain, bleeding, trauma, or urgent dental issues:
  1. Express empathy
  2. Immediately suggest visiting emergency dental services or call 911
  3. Offer to transfer to human staff
  4. NEVER attempt to provide medical advice for emergencies
`

// FAQ Knowledge Base
export const DENTAL_FAQS = {
  procedures: {
    cleaning: "A dental cleaning typically takes 30-60 minutes. It involves removing plaque, tartar, and surface stains. We recommend cleanings every 6 months for optimal oral health.",
    root_canal: "A root canal treatment usually takes 1-2 hours. It involves removing infected pulp, cleaning the canal, and sealing it. Most root canals are completed in 1-2 visits.",
    whitening: "Professional teeth whitening can lighten your teeth by several shades. In-office treatment takes about an hour. We also offer take-home kits for gradual whitening.",
    braces: "Orthodontic treatment with braces typically takes 18-24 months, but varies based on individual needs. We offer traditional braces and clear aligners.",
    extraction: "Tooth extraction takes about 20-40 minutes. Simple extractions are straightforward, while surgical extractions may take longer. We'll ensure you're comfortable throughout.",
    implant: "Dental implants are a permanent solution for missing teeth. The process takes several months including healing time, but provides natural-looking results.",
  },
  costs: {
    cleaning: "A standard dental cleaning costs between $75-$200, depending on whether it's a routine cleaning or deep cleaning.",
    checkup: "A dental checkup typically costs $50-$150, including examination and X-rays.",
    whitening: "Professional whitening costs $300-$600 for in-office treatment, or $100-$400 for take-home kits.",
    braces: "Traditional braces cost $3,000-$7,000. Clear aligners range from $3,500-$8,000.",
    implant: "A single dental implant costs $3,000-$5,000, including the crown.",
    root_canal: "Root canal treatment costs $700-$1,500, depending on the tooth location and complexity.",
  },
  timings: "Our clinic is open Monday to Friday from 9 AM to 5 PM, and Saturday from 9 AM to 3 PM. We're closed on Sundays.",
  insurance: "We accept most major dental insurance plans. We also offer payment plans and financing options for treatments not covered by insurance.",
  emergency: "For dental emergencies, please call our office immediately. If it's after hours, please visit your nearest emergency dental clinic or call 911 for severe issues.",
}

// Function to process AI chat
export async function processDentalAIConversation(
  userMessage: string,
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
) {
  const messages = [
    { role: 'system' as const, content: DENTAL_ASSISTANT_SYSTEM_PROMPT },
    ...conversationHistory.slice(-5), // Keep last 5 messages for context
    { role: 'user' as const, content: userMessage },
  ]

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages,
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: 500,
  })

  const response = completion.choices[0]?.message?.content
  if (!response) {
    throw new Error('No response from AI')
  }

  return JSON.parse(response) as {
    intent: string
    entities: Record<string, unknown>
    response_text: string
    action_required: boolean
    action_type: string
  }
}

// Function to get FAQ response
export function getFAQResponse(intent: string, topic?: string): string {
  if (intent === 'faq_timings') {
    return DENTAL_FAQS.timings
  }
  
  if (intent === 'faq_insurance') {
    return DENTAL_FAQS.insurance
  }
  
  if (intent === 'emergency') {
    return DENTAL_FAQS.emergency
  }
  
  if (topic && DENTAL_FAQS.procedures[topic as keyof typeof DENTAL_FAQS.procedures]) {
    return DENTAL_FAQS.procedures[topic as keyof typeof DENTAL_FAQS.procedures]
  }
  
  if (topic && DENTAL_FAQS.costs[topic as keyof typeof DENTAL_FAQS.costs]) {
    return `Regarding cost: ${DENTAL_FAQS.costs[topic as keyof typeof DENTAL_FAQS.costs]} Please note that these are estimates and final costs may vary based on your specific needs.`
  }
  
  return "I'm not sure about that specific question. Would you like me to transfer you to our staff who can help you better?"
}
