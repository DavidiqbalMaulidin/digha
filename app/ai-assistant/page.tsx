import { DashboardLayout } from '@/components/dashboard/layout-wrapper'

function AIAssistantContent() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">AI Assistant</h1>
      <p className="text-muted-foreground mb-8">Get AI help with your CV</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: 'CV Review', description: 'Get AI feedback on your CV' },
          { title: 'Improve Text', description: 'Enhance your CV content' },
          { title: 'Skill Suggestions', description: 'AI-powered skill recommendations' },
          { title: 'Achievement Ideas', description: 'Generate bullet points' },
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors cursor-pointer">
            <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AIAssistantPage() {
  return (
    <DashboardLayout>
      <AIAssistantContent />
    </DashboardLayout>
  )
}
