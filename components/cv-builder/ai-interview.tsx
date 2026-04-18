'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, ArrowRight, ArrowLeft } from 'lucide-react'
import type { AIInterviewAnswers } from '@/lib/types'

interface AIInterviewProps {
  onComplete: (answers: AIInterviewAnswers) => void
  isGenerating: boolean
}

export function AIInterview({ onComplete, isGenerating }: AIInterviewProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<AIInterviewAnswers>({
    fullName: '',
    targetRole: '',
    experience: '',
    skills: '',
    education: '',
  })

  const questions = [
    {
      id: 'fullName',
      question: "What's your full name?",
      placeholder: 'John Doe',
      type: 'text',
    },
    {
      id: 'targetRole',
      question: 'What role are you targeting?',
      placeholder: 'e.g., Software Engineer, Product Manager',
      type: 'text',
    },
    {
      id: 'experience',
      question: 'Describe your professional experience',
      placeholder: 'Share your key roles, achievements, and technologies...',
      type: 'textarea',
    },
    {
      id: 'skills',
      question: 'List your key skills',
      placeholder: 'e.g., React, Node.js, TypeScript, Python...',
      type: 'text',
    },
    {
      id: 'education',
      question: 'Tell us about your education',
      placeholder: 'School name, degree, graduation year...',
      type: 'text',
    },
  ]

  const handleAnswerChange = (value: string) => {
    const fieldName = questions[currentStep].id as keyof AIInterviewAnswers
    setAnswers(prev => ({
      ...prev,
      [fieldName]: value,
    }))
  }

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(answers)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentQuestion = questions[currentStep]
  const fieldValue = answers[currentQuestion.id as keyof AIInterviewAnswers]
  const progress = ((currentStep + 1) / questions.length) * 100

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-2xl">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-2xl font-bold text-primary">AI Interview</h2>
            <span className="text-sm text-muted-foreground">
              {currentStep + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm mb-8"
        >
          <h3 className="text-3xl font-bold mb-6">{currentQuestion.question}</h3>

          {currentQuestion.type === 'textarea' ? (
            <textarea
              value={fieldValue}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder={currentQuestion.placeholder}
              rows={6}
              disabled={isGenerating}
              className="w-full px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 resize-none"
            />
          ) : (
            <Input
              value={fieldValue}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder={currentQuestion.placeholder}
              disabled={isGenerating}
              className="bg-input border-border text-lg py-6"
            />
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={handleBack}
            disabled={currentStep === 0 || isGenerating}
            variant="outline"
            className="flex-1 border-border"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!fieldValue || isGenerating}
            className="flex-1 bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : currentStep === questions.length - 1 ? (
              <>
                Generate CV
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
