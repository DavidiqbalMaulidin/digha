import { DashboardLayout } from '@/components/dashboard/layout-wrapper'
import { Button } from '@/components/ui/button'
import { Crown } from 'lucide-react'

function SettingsContent() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Settings</h1>
      <p className="text-muted-foreground mb-8">Manage your account preferences</p>

      {/* Subscription Section */}
      <div className="mb-8 p-6 rounded-xl bg-card border border-border/50">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Your Plan</h2>
            <p className="text-muted-foreground">Currently on Free Plan</p>
          </div>
          <div className="text-3xl">⭐</div>
        </div>
        <Button className="bg-primary text-primary-foreground">
          <Crown className="w-4 h-4 mr-2" />
          Upgrade to Premium
        </Button>
      </div>

      {/* Premium Benefits */}
      <div className="mb-8 p-6 rounded-xl bg-secondary border border-border/50">
        <h2 className="text-xl font-bold mb-4">Premium Benefits</h2>
        <ul className="space-y-3">
          {[
            'Unlimited CV generations',
            'Remove watermark from PDFs',
            'Photo upload support',
            'Advanced AI improvements',
            'Priority support',
          ].map((benefit, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Account Section */}
      <div className="p-6 rounded-xl bg-card border border-border/50">
        <h2 className="text-xl font-bold mb-4">Account</h2>
        <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <SettingsContent />
    </DashboardLayout>
  )
}
