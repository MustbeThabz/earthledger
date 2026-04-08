import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AlertCircle, Leaf } from 'lucide-react'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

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
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-destructive" />
              </div>
              <CardTitle className="text-2xl">
                Authentication Error
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {params?.error ? (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    An error occurred during authentication:
                  </p>
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                    <p className="text-xs font-mono text-destructive break-words">
                      {params.error}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  An unspecified error occurred. Please try again later.
                </p>
              )}

              <Link href="/auth/login" className="block">
                <Button className="w-full">
                  Return to Sign In
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
