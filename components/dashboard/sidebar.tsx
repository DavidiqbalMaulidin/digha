'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { supabase } from '@/lib/supabase-client'
import { LayoutDashboard, FileText, Inbox, Bot, Settings, LogOut, Menu, X, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  userEmail?: string
  isPremium?: boolean
}

export function Sidebar({ userEmail, isPremium }: SidebarProps) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: FileText, label: 'CV Builder', href: '/cv-builder' },
    { icon: Inbox, label: 'My CVs', href: '/my-cvs' },
    { icon: Bot, label: 'AI Assistant', href: '/ai-assistant' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ]

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">DIGHA</h1>
        <p className="text-xs text-sidebar-accent mt-1">AI CV Builder</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <motion.div
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 hover:text-sidebar-primary transition-colors cursor-pointer"
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </motion.div>
          </Link>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-sidebar-border space-y-4">
        <div className="px-4 py-3 rounded-lg bg-sidebar-accent/10">
          <div className="flex items-center gap-2 mb-2">
            {isPremium ? (
              <Crown className="w-4 h-4 text-sidebar-primary" />
            ) : (
              <div className="w-4 h-4 rounded-full border border-sidebar-foreground" />
            )}
            <span className="text-xs font-semibold text-sidebar-primary">
              {isPremium ? 'PREMIUM' : 'FREE'}
            </span>
          </div>
          <p className="text-xs text-sidebar-foreground truncate">{userEmail}</p>
        </div>

        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full justify-start gap-2 text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent/10"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside className="hidden md:flex fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border flex-col z-50">
        {sidebarContent}
      </motion.aside>

      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg bg-card border border-border hover:bg-secondary"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={{ x: -256 }}
        animate={{ x: isOpen ? 0 : -256 }}
        transition={{ duration: 0.3 }}
        className="md:hidden fixed left-0 top-0 w-64 h-screen bg-sidebar border-r border-sidebar-border flex-col z-40"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
