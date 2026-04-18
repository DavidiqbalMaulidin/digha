'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Loader2 } from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession()
        
        if (!data.session) {
          router.push('/login')
          return
        }

        setUser(data.session.user)

        // Check subscription
        const { data: subData } = await supabase
          .from('subscriptions')
          .select('plan')
          .eq('user_id', data.session.user.id)
          .single()

        setIsPremium(subData?.plan === 'premium')
      } catch (error) {
        console.error('Auth check error:', error)
        router.push('/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex bg-background">
      <Sidebar userEmail={user.email} isPremium={isPremium} />
      <main className="flex-1 md:ml-64">
        <div className="pt-16 md:pt-0 px-4 md:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
