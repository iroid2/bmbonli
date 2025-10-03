import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, CheckCircle, ArrowRight } from "lucide-react"

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { email?: string }
}) {
  const email = searchParams.email

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Check Your Email</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg">
            We've sent a verification link to {email && <span className="font-bold text-primary">{email}</span>}
          </p>

          <div className="bg-muted/50 p-4 rounded-lg text-sm space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Check your inbox (and spam folder)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Click the verification link</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>You'll be automatically signed in</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm">The verification link will expire in 24 hours.</p>

          <div className="pt-4 space-y-2">
            <Button asChild className="w-full">
              <Link href="/">
                <ArrowRight className="w-4 h-4 mr-2" />
                Continue to App
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground">You can sign in once you've verified your email</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
