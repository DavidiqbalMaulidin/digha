'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase-client'
import { DashboardLayout } from '@/components/dashboard/layout-wrapper'
import { CVPreview } from '@/components/cv-builder/cv-preview'
import { Button } from '@/components/ui/button'
import { Edit, Download, Trash2, Eye, Loader2 } from 'lucide-react'
import type { CV } from '@/lib/types'

function MyCVsContent() {
  const router = useRouter()
  const [cvs, setCVs] = useState<CV[]>([])
  const [selectedCV, setSelectedCV] = useState<CV | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    fetchCVs()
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

  const fetchCVs = async () => {
    try {
      const { data: session } = await supabase.auth.getSession()
      if (!session.session?.user) {
        router.push('/login')
        return
      }

      const { data, error } = await supabase
        .from('cvs')
        .select('*')
        .eq('user_id', session.session.user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setCVs((data as CV[]) || [])
    } catch (error) {
      console.error('Error fetching CVs:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (cvId: string) => {
    if (!confirm('Are you sure you want to delete this CV?')) return

    setIsDeleting(cvId)
    try {
      const { error } = await supabase.from('cvs').delete().eq('id', cvId)
      if (error) throw error
      setCVs(cvs.filter(cv => cv.id !== cvId))
      if (selectedCV?.id === cvId) setSelectedCV(null)
    } catch (error) {
      console.error('Error deleting CV:', error)
      alert('Failed to delete CV')
    } finally {
      setIsDeleting(null)
    }
  }

  const handleDownloadPDF = async (cv: CV) => {
    try {
      const { generatePDFFromCV } = await import('@/lib/pdf-generator')
      await generatePDFFromCV(cv.content, !isPremium)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Failed to download PDF')
    }
  }

  const handleEdit = (cv: CV) => {
    // In a real app, this would open an edit modal or navigate to editor
    alert('Edit functionality coming soon')
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">My CVs</h1>
      <p className="text-muted-foreground mb-8">Manage and download your saved CVs</p>

      {cvs.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 bg-card rounded-2xl border border-border/50"
        >
          <p className="text-muted-foreground mb-4">No CVs yet. Create one to get started!</p>
          <Button
            onClick={() => router.push('/cv-builder')}
            className="bg-primary text-primary-foreground"
          >
            Create Your First CV
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* CV List */}
          <div className="lg:col-span-1">
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {cvs.map((cv, idx) => (
                <motion.div
                  key={cv.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedCV(cv)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedCV?.id === cv.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <h3 className="font-semibold truncate">{cv.content.name}</h3>
                  <p className="text-sm text-muted-foreground">{cv.title}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(cv.created_at).toLocaleDateString()}
                  </p>
                </motion.div>
              ))}
            </div>

            <Button
              onClick={() => router.push('/cv-builder')}
              className="w-full mt-4 bg-primary text-primary-foreground"
            >
              Create New CV
            </Button>
          </div>

          {/* CV Preview and Actions */}
          {selectedCV && (
            <div className="lg:col-span-2 space-y-6">
              <div className="flex gap-2">
                <Button
                  onClick={() => handleEdit(selectedCV)}
                  variant="outline"
                  className="flex-1 border-border"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button
                  onClick={() => handleDownloadPDF(selectedCV)}
                  className="flex-1 bg-primary text-primary-foreground"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button
                  onClick={() => handleDelete(selectedCV.id)}
                  disabled={isDeleting === selectedCV.id}
                  variant="outline"
                  className="border-destructive text-destructive hover:bg-destructive/10"
                >
                  {isDeleting === selectedCV.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </Button>
              </div>

              {!isPremium && (
                <div className="p-3 rounded-lg bg-secondary border border-border text-xs text-muted-foreground">
                  Free version includes watermark
                </div>
              )}

              <div className="max-h-[600px] overflow-auto rounded-xl">
                <CVPreview data={selectedCV.content} showWatermark={!isPremium} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function MyCVsPage() {
  return (
    <DashboardLayout>
      <MyCVsContent />
    </DashboardLayout>
  )
}
