import { DashboardLayout } from '@/components/dashboard/layout-wrapper'
import { motion } from 'framer-motion'

function DashboardContent() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome to DIGHA AI</h1>
        <p className="text-muted-foreground">Build professional CVs with AI assistance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Quick Stats',
            value: '5',
            label: 'CVs Created',
            icon: '📊',
          },
          {
            title: 'Latest CV',
            value: 'Software Engineer',
            label: 'Updated 2 days ago',
            icon: '📄',
          },
          {
            title: 'Plan Status',
            value: 'Free',
            label: 'Upgrade to Premium',
            icon: '⭐',
          },
        ].map((card, i) => (
          <div
            key={i}
            className="p-6 rounded-xl bg-card border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-colors"
          >
            <div className="text-3xl mb-3">{card.icon}</div>
            <p className="text-sm text-muted-foreground mb-1">{card.title}</p>
            <h3 className="text-2xl font-bold mb-2">{card.value}</h3>
            <p className="text-xs text-muted-foreground">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Getting Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              step: '1',
              title: 'Choose Your Mode',
              description: 'Select AI-powered interview mode or manual entry',
            },
            {
              step: '2',
              title: 'Build Your CV',
              description: 'Answer questions or fill in your details',
            },
            {
              step: '3',
              title: 'Preview & Edit',
              description: 'Review and customize your CV in real-time',
            },
            {
              step: '4',
              title: 'Download',
              description: 'Export as PDF and apply to jobs',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-secondary border border-border/50"
            >
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardContent />
    </DashboardLayout>
  )
}
