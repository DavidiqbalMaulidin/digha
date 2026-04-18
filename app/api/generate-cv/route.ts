import { generateCVWithAI } from '@/lib/groq'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { answers } = body

    if (!answers) {
      return NextResponse.json(
        { error: 'Missing answers' },
        { status: 400 }
      )
    }

    const cvData = await generateCVWithAI(answers)
    
    return NextResponse.json({
      success: true,
      data: cvData,
    })
  } catch (error) {
    console.error('Error generating CV:', error)
    return NextResponse.json(
      { error: 'Failed to generate CV' },
      { status: 500 }
    )
  }
}
