export interface UserProfile {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  created_at: string
}

export interface CV {
  id: string
  user_id: string
  title: string
  content: {
    name: string
    role: string
    summary: string
    skills: string[]
    experience: {
      company: string
      position: string
      duration: string
      description: string[]
    }[]
    education: {
      school: string
      degree: string
      field: string
      year: string
    }[]
    contact: {
      email: string
      phone: string
      location: string
      website?: string
    }
  }
  photo_url?: string
  created_at: string
  updated_at: string
}

export interface Subscription {
  user_id: string
  plan: 'free' | 'premium'
  status: 'active' | 'cancelled'
  generations_count: number
  created_at: string
  updated_at: string
}

export type AIInterviewQuestion = {
  id: string
  question: string
  fieldName: keyof AIInterviewAnswers
}

export type AIInterviewAnswers = {
  fullName: string
  targetRole: string
  experience: string
  skills: string
  education: string
}

export interface CVBuilderState {
  mode: 'ai' | 'manual'
  isGenerating: boolean
  cvData: CV['content'] | null
}
