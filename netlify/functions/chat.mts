import { GoogleGenAI } from '@google/genai'

type ChatHistoryItem = {
  role?: string
  sender?: string
  text?: string
}

type ChatRequest = {
  message?: string
  systemInstruction?: string
  history?: ChatHistoryItem[]
  language?: string
  imageBase64?: string
  mimeType?: string
}

const jsonResponse = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })

export default async (request: Request) => {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  let body: ChatRequest

  try {
    body = await request.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body' }, 400)
  }

  const {
    message = '',
    systemInstruction = '',
    history = [],
    language = 'ta',
    imageBase64,
    mimeType,
  } = body

  if (!message.trim() && !imageBase64) {
    return jsonResponse({ error: 'A message or image is required' }, 400)
  }

  const defaultInstruction =
    language === 'ta'
      ? 'நீங்கள் பயனுள்ள தமிழ் மற்றும் ஆங்கில AI உதவியாளர். பயனர் தமிழில் கேட்டால் தெளிவான, எளிமையான தமிழில் பதிலளிக்கவும். குறியீடு கேட்டால் குறியீட்டுடன் சுருக்கமான தமிழ் விளக்கமும் வழங்கவும்.'
      : 'You are a helpful AI assistant. Provide concise, clear, structured answers and format code blocks with language names.'

  const instruction = systemInstruction
    ? `${defaultInstruction}\n${systemInstruction}`
    : defaultInstruction

  try {
    const ai = new GoogleGenAI({})
    let text: string | undefined

    if (imageBase64 && mimeType) {
      const response = await ai.models.generateContent({
        model: 'gemini-flash-latest',
        contents: {
          parts: [
            { inlineData: { mimeType, data: imageBase64 } },
            { text: message || 'Analyze this image in detail.' },
          ],
        },
        config: { systemInstruction: instruction },
      })
      text = response.text
    } else {
      const formattedHistory = history
        .filter((item) => typeof item.text === 'string' && item.text.trim())
        .map((item) => ({
          role: item.role === 'user' || item.sender === 'user' ? 'user' : 'model',
          parts: [{ text: item.text as string }],
        }))

      const chat = ai.chats.create({
        model: 'gemini-flash-latest',
        config: { systemInstruction: instruction },
        history: formattedHistory,
      })
      const response = await chat.sendMessage({ message })
      text = response.text
    }

    if (!text) {
      return jsonResponse({ error: 'The AI service returned an empty response' }, 502)
    }

    return jsonResponse({ text })
  } catch (error) {
    console.error('Chat function failed', error)
    return jsonResponse(
      {
        error:
          language === 'ta'
            ? 'AI சேவையை தற்போது அணுக முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.'
            : 'The AI service is currently unavailable. Please try again shortly.',
      },
      500,
    )
  }
}

export const config = {
  path: '/api/chat',
}
