import { NextRequest, NextResponse } from 'next/server'
import { processDentalAIConversation, getFAQResponse } from '@/lib/openai'
import { parseIntent, generateAIResponse } from '@/lib/intentParser'
import { z } from 'zod'

// Validation schema for AI chat request
const chatRequestSchema = z.object({
  message: z.string().min(1),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional(),
  sessionId: z.string().optional(),
})

// POST /api/ai - Process AI chat
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validation = chatRequestSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      )
    }

    const { message, conversationHistory = [] } = validation.data

    // Process the conversation using AI
    const result = await processDentalAIConversation(message, conversationHistory)

    // Generate a natural response
    let responseText = result.response_text

    // If it's an FAQ, get the detailed response
    if (result.intent.startsWith('faq_')) {
      responseText = getFAQResponse(result.intent, result.entities.procedure as string | undefined)
    } else if (!result.response_text) {
      // Generate a contextual response if none provided
      responseText = await generateAIResponse(result.intent, result.entities)
    }

    return NextResponse.json({
      intent: result.intent,
      entities: result.entities,
      response: responseText,
      action_required: result.action_required,
      action_type: result.action_type,
    })
  } catch (error) {
    console.error('AI processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process AI request', response: "I'm sorry, something went wrong. Please try again." },
      { status: 500 }
    )
  }
}

// GET /api/ai - Health check
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'AI Dental Assistant API is running',
    capabilities: [
      'book_appointment',
      'cancel_appointment',
      'check_availability',
      'faq_procedure',
      'faq_cost',
      'faq_timings',
      'emergency',
      'transfer_human',
    ],
  })
}
