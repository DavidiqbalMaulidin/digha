'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase-client'
import { AIInterview } from '@/components/cv-builder/ai-interview'
import { ManualMode } from '@/components/cv-builder/manual-mode'
import { CVPreview } from '@/components/cv-builder/cv-preview'
import { DashboardLayout } from '@/components/dashboard/layout-wrapper'
import { Button } from '@/components/ui/button'
import { Download, Loader2 } from 'lucide-react'
import type { CV, AIInterviewAnswers } from '@/lib/types'

function CVBuilderContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const mode = searchParams.get('mode') || 'ai'

  const [selectedMode, setSelectedMode] = useState<'ai' | 'manual'>(mode as 'ai' | 'manual')
  const [cvData, setCVData] = useState<CV['content'] | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    checkPremium()
  }, [])

  const checkPremium = async () => {
    try {
      const { data } = await supabase.auth.getSession()
      if (data.session?.user) {
        const { data: subData } = await supabase
          .from('subscriptions')
          .select('plan')
          .eq('user_id', data.session.user.id)
          .single()
        setIsPremium(subData?.plan === 'premium')
      }
    } catch (error) {
      console.error('Error checking premium:', error)
    }
  }

  const handleAIComplete = async (answers: AIInterviewAnswers) => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })

      if (!response.ok) throw new Error('Failed to generate CV')

      const { data } = await response.json()
      setCVData({
        name: answers.fullName,
        role: answers.targetRole,
        summary: data.summary || '',
        skills: data.skills || [],
        experience: data.experience || [],
        education: data.education || [],
        contact: {
          email: '',
          phone: '',
          location: '',
        },
      })
      setShowPreview(true)
    } catch (error) {
      console.error('Error generating CV:', error)
      alert('Failed to generate CV. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveCV = async (data: CV['content']) => {
    try {
      const { data: session } = await supabase.auth.getSession()
      if (!session.session?.user) {
        router.push('/login')
        return
      }

      const cvRecord = {
        user_id: session.session.user.id,
        title: data.name || 'Untitled CV',
        content: data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const { error } = await supabase.from('cvs').insert(cvRecord)
      if (error) throw error

      alert('CV saved successfully!')
      setCVData(data)
      setShowPreview(true)
    } catch (error) {
      console.error('Error saving CV:', error)
      alert('Failed to save CV')
    }
  }

  const handleDownloadPDF = async () => {
    if (!cvData) return

    try {
      const { generatePDFFromCV } = await import('@/lib/pdf-generator')
      await generatePDFFromCV(cvData, !isPremium)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Failed to download PDF')
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Mode Selection */}
      {!showPreview && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-6">Build Your CV</h1>
          <div className="flex gap-4">
            {[
              { id: 'ai', label: '🤖 AI Interview', description: 'AI asks questions' },
              { id: 'manual', label: '✍️ Manual Entry', description: 'Fill in yourself' },
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedMode(m.id as 'ai' | 'manual')}
                className={`flex-1 p-6 rounded-xl border-2 transition-all ${
                  selectedMode === m.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <div className="text-xl font-bold mb-2">{m.label}</div>
                <div className="text-sm text-muted-foreground">{m.description}</div>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Content Area */}
      {!showPreview ? (
        selectedMode === 'ai' ? (
          <AIInterview onComplete={handleAIComplete} isGenerating={isGenerating} />
        ) : (
          <ManualMode onSave={handleSaveCV} />
        )
      ) : (
        /* Preview Mode */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">CV Preview</h2>
            <div className="flex gap-4">
              <Button
                onClick={() => setShowPreview(false)}
                variant="outline"
                className="border-border"
              >
                Edit
              </Button>
              <Button
                onClick={handleDownloadPDF}
                className="bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>

          {!isPremium && (
            <div className="p-4 rounded-lg bg-secondary border border-border text-sm text-muted-foreground">
              Free version includes watermark. Upgrade to Premium to remove it.
            </div>
          )}

          <div className="max-h-[1200px] overflow-auto rounded-xl">
            <CVPreview data={cvData} showWatermark={!isPremium} />
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function CVBuilderPage() {
  return (
    <DashboardLayout>
      <CVBuilderContent />
    </DashboardLayout>
  )
}
