import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, RefreshCw } from "lucide-react"

export default async function AuthCodeErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  const getErrorMessage = (errorCode?: string) => {
    switch (errorCode) {
      case "access_denied":
        return "You cancelled the sign-in process. No worries!"
      case "no_code":
        return "No authentication code was provided."
      case "unexpected_error":
        return "An unexpected error occurred during sign-in."
      case "server_error":
        return "There was an error creating your account."
      default:
        return "There was an error signing you in."
    }
  }

  const getErrorDescription = (errorCode?: string) => {
    switch (errorCode) {
      case "access_denied":
        return "You can try signing in again whenever you're ready."
      case "no_code":
        return "Please try the sign-in process again."
      case "unexpected_error":
        return "Our team has been notified. Please try again."
      default:
        return "This could be due to a network issue or the authentication link expiring."
    }
  }

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <CardTitle className="text-2xl">Authentication Issue</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg font-semibold">{getErrorMessage(error)}</p>
          <p className="text-muted-foreground">{getErrorDescription(error)}</p>

          {error && <div className="text-xs text-muted-foreground bg-muted p-2 rounded">Error code: {error}</div>}

          <div className="pt-4 space-y-2">
            <Button asChild className="w-full">
              <Link href="/">
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
