import { NextResponse } from 'next/server';
import Groq from 'Groq-sdk';

// Initialize the Groq client.
// It will automatically pull the key from process.env.GROQ_API_KEY
const groq = new Groq();

export async function POST(request: Request) {
  try {
    // 1. Extract the messages array and model preference from the frontend incoming body
    const { messages, model } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'A valid "messages" array is required in the request body.' },
        { status: 400 }
      );
    }

    // 2. Request a chat completion from Groq
    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      // Default to a highly capable open-source model if none is provided
      model: model || 'llama-3.3-70b-versatile',
    });

    // 3. Return the response back to your client frontend
    return NextResponse.json(chatCompletion.choices[0]?.message);
  } catch (error: any) {
    console.error('Groq API Route Error:', error);
    return NextResponse.json(
      { error: error?.message || 'An internal error occurred' },
      { status: 500 }
    );
  }
}