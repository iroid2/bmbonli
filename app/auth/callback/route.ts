import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const callbackStartTime = Date.now()
  console.log(`[v0] 🔄 OAuth callback started at ${new Date().toISOString()}`)

  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/"
  const error = searchParams.get("error")
  const error_description = searchParams.get("error_description")

  const baseUrl = origin

  // DEBUG: Add debug mode check
  const debug = searchParams.get("debug") === "true"

  console.log("baseUrl", baseUrl)

  // Enhanced parameter logging
  console.log(`[v0] 📊 Complete callback analysis:`, {
    url: request.url,
    origin,
    allSearchParams: Object.fromEntries(searchParams.entries()),
    extractedParams: {
      code: code ? `${code.substring(0, 10)}...` : null, // Truncate for security
      next,
      error,
      error_description,
      type: searchParams.get("type"),
      state: searchParams.get("state"),
    }
  })

  console.log(`[DEBUG] All URL parameters:`, Object.fromEntries(searchParams.entries()))
  
  if (debug) {
    console.log(`[DEBUG] Stopping execution for debugging`)
    return new NextResponse(JSON.stringify({
      message: "Debug mode - execution stopped",
      params: Object.fromEntries(searchParams.entries()),
      origin,
      timestamp: new Date().toISOString()
    }, null, 2), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  // Handle OAuth errors
  if (error) {
    console.error(`[v0] ❌ OAuth error: ${error}, ${error_description}`)
    return NextResponse.redirect(`${baseUrl}/auth/auth-code-error?error=${encodeURIComponent(error)}`)
  }

  if (code) {
    try {
      console.log(`[v0] 🔄 Exchanging code for session...`)
      const exchangeStartTime = Date.now()

      const supabase = await createClient()
      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

      const exchangeDuration = Date.now() - exchangeStartTime
      console.log(`[v0] ⏱️ Code exchange took ${exchangeDuration}ms`)

      if (exchangeError) {
        console.error(`[v0] ❌ Code exchange error:`, exchangeError)
        return NextResponse.redirect(
          `${baseUrl}/auth/auth-code-error?error=${encodeURIComponent(exchangeError.message)}`,
        )
      }

      if (data.user) {
        console.log(`[v0] ✅ User authenticated:`, {
          userId: data.user.id,
          email: data.user.email,
          createdAt: data.user.created_at,
          lastSignIn: data.user.last_sign_in_at,
        })

        // Check if this is email verification
        const isEmailVerification = searchParams.get("type") === "signup"
        console.log(`[v0] 📧 Is email verification: ${isEmailVerification}`)

        // Check if profile exists, create if it doesn't
        const profileCheckStartTime = Date.now()
        const { data: existingProfile } = await supabase.from("profiles").select("id").eq("id", data.user.id).single()
        const profileCheckDuration = Date.now() - profileCheckStartTime
        console.log(`[v0] ⏱️ Profile check took ${profileCheckDuration}ms, exists: ${!!existingProfile}`)

        // Profile creation is now handled by the database trigger
        // No need to manually create profiles here

        const totalCallbackDuration = Date.now() - callbackStartTime
        console.log(`[v0] ⏱️ Total callback processing took ${totalCallbackDuration}ms`)

        // DEBUG: Stop here if debug flag is present
        if (debug) {
          return new NextResponse(JSON.stringify({
            message: "Debug: Authentication successful, stopping before redirect",
            user: {
              id: data.user.id,
              email: data.user.email,
              created_at: data.user.created_at,
              last_sign_in_at: data.user.last_sign_in_at,
            },
            session: !!data.session,
            isEmailVerification: searchParams.get("type") === "signup",
            nextUrl: next,
            allParams: Object.fromEntries(searchParams.entries()),
            profileExists: !!existingProfile,
            timings: {
              exchangeDuration,
              profileCheckDuration,
              totalCallbackDuration
            }
          }, null, 2), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          })
        }

        // If this is email verification, redirect with a welcome message
        if (isEmailVerification) {
          console.log(`[v0] 🎉 Redirecting to welcome page`)
          return NextResponse.redirect(`${baseUrl}/?welcome=true`)
        }

        // Successful authentication - redirect to home
        console.log(`[v0] 🏠 Redirecting to: ${baseUrl}${next}`)
        return NextResponse.redirect(`${baseUrl}${next}`)
      }
    } catch (error) {
      console.error(`[v0] 💥 Unexpected auth error:`, error)
      return NextResponse.redirect(`${baseUrl}/auth/auth-code-error?error=unexpected_error`)
    }
  }

  // No code provided
  console.error(`[v0] ❌ No code provided in callback`)
  return NextResponse.redirect(`${baseUrl}/auth/auth-code-error?error=no_code`)
}
