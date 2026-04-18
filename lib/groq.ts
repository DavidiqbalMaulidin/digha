import { Groq } from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function generateCVWithAI(answers: {
  fullName: string
  targetRole: string
  experience: string
  skills: string
  education: string
}) {
  const prompt = `You are a professional CV writer. Based on the following information, generate a comprehensive and ATS-optimized CV. Use strong action verbs and professional language.

Name: ${answers.fullName}
Target Role: ${answers.targetRole}
Experience: ${answers.experience}
Skills: ${answers.skills}
Education: ${answers.education}

Please generate a CV with the following JSON structure:
{
  "summary": "A professional 2-3 sentence summary",
  "skills": ["skill1", "skill2", "skill3", ...],
  "experience": [
    {
      "company": "Company Name",
      "position": "Job Title",
      "duration": "Month Year - Month Year",
      "description": ["bullet point", "bullet point", ...]
    }
  ],
  "education": [
    {
      "school": "School Name",
      "degree": "Degree Type",
      "field": "Field of Study",
      "year": "Graduation Year"
    }
  ]
}

Return ONLY valid JSON, no markdown or additional text.`

  const message = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Groq')
  }

  try {
    const generatedData = JSON.parse(content.text)
    return generatedData
  } catch (error) {
    console.error('Failed to parse Groq response:', content.text)
    throw new Error('Failed to parse AI response')
  }
}

export async function improveText(text: string): Promise<string> {
  const prompt = `Improve the following text to be more professional and ATS-friendly. Use strong action verbs where appropriate. Return only the improved text.

Original text: ${text}`

  const message = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 256,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Groq')
  }

  return content.text
}
