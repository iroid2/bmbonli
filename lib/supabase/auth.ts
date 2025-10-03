import { createClient } from "./client"
import type { Provider } from "@supabase/supabase-js"

export async function signInWithProvider(provider: Provider) {
  const supabase = createClient()

  const redirectUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/auth/callback`
      : "https://beyondmydeskk.vercel.app/auth/callback"

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: redirectUrl,
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  })

  return { data, error }
}

export async function signOut() {
  const supabase = createClient()
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  const supabase = createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  return { user, error }
}

export async function getUserProfile(userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

  return { data, error }
}

export function clearAllAuthData() {
  if (typeof window === 'undefined') return
  
  try {
    // Clear all Supabase-related keys
    const localStorageKeys = Object.keys(localStorage).filter((k) => k.startsWith("sb-"))
    const sessionStorageKeys = Object.keys(sessionStorage).filter((k) => k.startsWith("sb-"))
    
    console.log("[Auth] Found localStorage keys to clear:", localStorageKeys)
    console.log("[Auth] Found sessionStorage keys to clear:", sessionStorageKeys)
    
    localStorageKeys.forEach((k) => {
      console.log(`[Auth] Removing localStorage key: ${k}`)
      localStorage.removeItem(k)
    })
    sessionStorageKeys.forEach((k) => {
      console.log(`[Auth] Removing sessionStorage key: ${k}`)
      sessionStorage.removeItem(k)
    })
    
    // Clear any other auth-related keys
    const authKeys = ['supabase.auth.token', 'supabase.auth.refresh_token', 'supabase.auth.user', 'auth-sign-out']
    authKeys.forEach((k) => {
      localStorage.removeItem(k)
      sessionStorage.removeItem(k)
    })
    
    // Force clear any remaining auth data
    const allKeys = Object.keys(localStorage)
    const remainingAuthKeys = allKeys.filter(k => 
      k.includes('supabase') || 
      k.includes('auth') || 
      k.includes('session') ||
      k.includes('token')
    )
    
    if (remainingAuthKeys.length > 0) {
      console.log("[Auth] Found additional auth-related keys:", remainingAuthKeys)
      remainingAuthKeys.forEach(k => {
        console.log(`[Auth] Force removing: ${k}`)
        localStorage.removeItem(k)
      })
    }
    
    console.log("[Auth] All auth data cleared from storage")
  } catch (error) {
    console.warn("[Auth] Error clearing auth data:", error)
  }
}
