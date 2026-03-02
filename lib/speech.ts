import { openai } from './openai'

// Transcribe audio using OpenAI Whisper
export async function transcribeAudio(audioUrl: string): Promise<string> {
  try {
    const response = await fetch(audioUrl)
    const audioBuffer = await response.arrayBuffer()
    const audioFile = new File([audioBuffer], 'audio.wav', { type: 'audio/wav' })

    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'en',
    })

    return transcription.text
  } catch (error) {
    console.error('Transcription error:', error)
    throw new Error('Failed to transcribe audio')
  }
}

// Convert text to speech using OpenAI TTS (or ElevenLabs if configured)
export async function textToSpeech(text: string): Promise<Buffer> {
  const voice = process.env.TTS_VOICE || 'alloy'
  
  try {
    const response = await openai.audio.speech.create({
      model: 'tts-1',
      voice: voice as 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer',
      input: text,
    })

    const buffer = Buffer.from(await response.arrayBuffer())
    return buffer
  } catch (error) {
    console.error('TTS error:', error)
    throw new Error('Failed to generate speech')
  }
}

// Alternative: ElevenLabs TTS
export async function elevenLabsTTS(text: string, voiceId?: string): Promise<ArrayBuffer> {
  const apiKey = process.env.ELEVENLABS_API_KEY
  const defaultVoiceId = voiceId || '21m00Tcm4TlvDq8ikWAM' // Rachel voice
  
  if (!apiKey) {
    throw new Error('ElevenLabs API key not configured')
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${defaultVoiceId}`,
    {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      }),
    }
  )

  if (!response.ok) {
    throw new Error(`ElevenLabs API error: ${response.statusText}`)
  }

  return response.arrayBuffer()
}

// Get audio duration (placeholder - would need proper audio processing)
export function estimateAudioDuration(text: string): number {
  // Average speaking rate: 150 words per minute
  // Average words per sentence: 15
  const words = text.split(/\s+/).length
  const minutes = words / 150
  return Math.ceil(minutes * 60) // Return seconds
}
