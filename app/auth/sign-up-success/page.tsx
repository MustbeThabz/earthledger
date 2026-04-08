import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Leaf, Mail } from 'lucide-react'

export default function Page() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Leaf className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-primary">EarthLedger</h1>
            </div>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">
                Check Your Email
              </CardTitle>
              <CardDescription>We&apos;ve sent you a confirmation link</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Welcome to EarthLedger! We&apos;ve sent a confirmation email to your inbox.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Click the link in the email to verify your account and start tracking your carbon footprint.
                </p>
              </div>

              <div className="bg-secondary/10 border border-border/40 rounded-lg p-4">
                <p className="text-xs text-muted-foreground mb-2">Didn&apos;t receive the email?</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Check your spam folder</li>
                  <li>• Make sure you entered the correct email</li>
                  <li>• Wait a few moments and try again</li>
                </ul>
              </div>

              <Link href="/auth/login" className="block">
                <Button variant="outline" className="w-full">
                  Back to Sign In
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
