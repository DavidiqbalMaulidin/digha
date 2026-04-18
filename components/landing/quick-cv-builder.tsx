'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

interface QuickCVBuilderProps {
  onGenerate?: (data: any) => void
}

export function QuickCVBuilder({ onGenerate }: QuickCVBuilderProps) {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    experience: '',
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCV, setGeneratedCV] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleGenerate = async () => {
    setError(null)

    if (!formData.name || !formData.role || !formData.experience) {
      setError('Semua field harus diisi')
      return
    }

    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: {
            fullName: formData.name,
            targetRole: formData.role,
            experience: formData.experience,
            skills: '',
            education: '',
          },
        }),
      })

      // 🔥 ambil response JSON dulu dengan aman
      const result = await response.json()

      // kalau backend error
      if (!response.ok) {
        throw new Error(result?.error || 'Failed to generate CV')
      }

      // amanin data
      const data = result?.data

      if (!data) {
        throw new Error('Invalid response from server')
      }

      setGeneratedCV(data)
      onGenerate?.(data)
    } catch (err: any) {
      console.error('Error generating CV:', err)
      setError(err.message || 'Terjadi kesalahan')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-2xl border border-border/50 p-8 backdrop-blur-sm"
        >
          <h2 className="text-3xl font-bold mb-2 text-primary">
            Quick CV Builder
          </h2>
          <p className="text-muted-foreground mb-8">
            No login required - create a basic CV instantly
          </p>

          <div className="space-y-6">
            {/* ERROR MESSAGE */}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 text-red-500 text-sm border border-red-500/30">
                {error}
              </div>
            )}

            {/* NAME */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                disabled={isGenerating}
              />
            </div>

            {/* ROLE */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Target Role
              </label>
              <Input
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Software Engineer"
                disabled={isGenerating}
              />
            </div>

            {/* EXPERIENCE */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Experience
              </label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Describe your professional experience..."
                rows={4}
                disabled={isGenerating}
                className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              />
            </div>

            {/* BUTTON */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate CV'
              )}
            </Button>

            {/* RESULT */}
            {generatedCV && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-secondary rounded-lg"
              >
                <p className="text-sm text-muted-foreground mb-4 text-center">
                  Generated by DIGHA AI
                </p>

                <div className="text-center text-primary font-semibold">
                  {generatedCV.summary || 'CV berhasil dibuat'}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}