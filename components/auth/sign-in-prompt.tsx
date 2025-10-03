// "use client"

// import { useState } from "react"
// import { useAuth } from "@/hooks/use-auth"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"
// import { Chrome, AlertCircle } from "lucide-react"

// // Provider configuration - easy to extend with new providers
// const authProviders = [
//   {
//     id: "google" as const,
//     name: "Google",
//     icon: Chrome,
//     bgColor: "bg-white hover:bg-gray-50",
//     textColor: "text-gray-900",
//     borderColor: "border-gray-300",
//   },
// ]

// export function SignInPrompt() {
//   const { isSignInPromptOpen, closeSignInPrompt, signInWithProvider } = useAuth()
//   const [isSignUp, setIsSignUp] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [error, setError] = useState("")

//   const handleProviderSignIn = async (providerId: (typeof authProviders)[0]["id"]) => {
//     try {
//       console.log(`[v0] 🖱️ User clicked ${providerId} sign-in at ${new Date().toISOString()}`)
//       console.log(`[v0] 🌍 Current window location:`, window.location.href)
//       console.log(`[v0] 🏠 Window origin:`, window.location.origin)
//       const clickStartTime = Date.now()

//       setIsLoading(true)
//       setError("")
//       console.log(`[v0] 📋 Provider ID:`, providerId)
//       const result = await signInWithProvider(providerId)

//       const clickDuration = Date.now() - clickStartTime
//       console.log(`[v0] ⏱️ Sign-in button processing took ${clickDuration}ms`)

//       if (result.error) {
//         console.error(`[v0] ❌ Sign-in error: ${result.error}`)
//         setError(result.error)
//       } else {
//         console.log(`[v0] ✅ Sign-in initiated successfully, redirecting to OAuth...`)
//       }
//       // Note: For OAuth, the redirect happens automatically, so we don't close the modal here
//     } catch (error) {
//       console.error(`[v0] 💥 Unexpected sign-in error:`, error)
//       setError(`Failed to sign in with ${authProviders.find((p) => p.id === providerId)?.name}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const resetForm = () => {
//     setIsSignUp(false)
//     setError("")
//   }

//   const handleClose = (open: boolean) => {
//     if (!open) {
//       resetForm()
//       closeSignInPrompt()
//     }
//   }

//   return (
//     <Dialog open={isSignInPromptOpen} onOpenChange={handleClose}>
//       <DialogContent className="font-handwritten max-w-sm">
//         <DialogHeader className="text-center">
//           <DialogTitle className="text-3xl">{isSignUp ? "Join the Community" : "Welcome Back"}</DialogTitle>
//           <DialogDescription className="text-base">
//             {isSignUp
//               ? "Create an account to save spots, check in, and become a local champion."
//               : "Sign in to access your saved spots and check-ins."}
//           </DialogDescription>
//         </DialogHeader>

//         <div className="space-y-4">
//           {/* Error Message */}
//           {error && (
//             <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
//               <AlertCircle className="w-4 h-4 flex-shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}

//           {/* Provider Sign In Buttons */}
//           <div className="space-y-2">
//             {authProviders.map((provider) => {
//               const Icon = provider.icon
//               return (
//                 <Button
//                   key={provider.id}
//                   onClick={() => handleProviderSignIn(provider.id)}
//                   disabled={isLoading}
//                   className={`w-full h-12 text-base ${provider.bgColor} ${provider.textColor} border ${provider.borderColor}`}
//                   variant="outline"
//                 >
//                   <Icon className="w-5 h-5 mr-2" />
//                   {isSignUp ? `Sign up with ${provider.name}` : `Sign in with ${provider.name}`}
//                 </Button>
//               )
//             })}
//           </div>

//           {/* Toggle Sign Up/Sign In */}
//           <div className="text-center">
//             <Button
//               variant="ghost"
//               onClick={() => {
//                 setIsSignUp(!isSignUp)
//                 setError("")
//               }}
//               disabled={isLoading}
//               className="text-sm"
//             >
//               {isSignUp ? "Already have an account? Sign in with Google" : "Don't have an account? Sign up with Google"}
//             </Button>
//           </div>
//         </div>

//         <p className="text-xs text-center text-muted-foreground px-4">
//           By continuing, you agree to our Terms of Service and Privacy Policy.
//         </p>
//       </DialogContent>
//     </Dialog>
//   )
// }
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Chrome, AlertCircle, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

/* ---------- Provider config (extend as needed) ---------- */
const authProviders = [
  {
    id: "google" as const,
    name: "Google",
    icon: Chrome,
    bgColor: "bg-white hover:bg-gray-50",
    textColor: "text-gray-900",
    borderColor: "border-gray-300",
  },
];

type UseAuthShape = {
  isSignInPromptOpen?: boolean;
  closeSignInPrompt?: () => void;
  openSignUpPrompt?: () => void;

  // OAuth
  signInWithProvider?: (providerId: "google") => Promise<{ error?: string }>;

  // Credentials
  signInWithCredentials?: (opts: {
    email: string;
    password: string;
  }) => Promise<{ error?: string }>;

  // Optional password reset (if your hook supports it)
  resetPassword?: (email: string) => Promise<{ error?: string }>;
};

export function SignInPrompt() {
  const router = useRouter();
  const {
    isSignInPromptOpen,
    closeSignInPrompt,
    openSignUpPrompt,
    signInWithProvider,
    signInWithCredentials,
    resetPassword,
  } = useAuth() as unknown as UseAuthShape;

  // Fallbacks so things still work even if your hook doesn't implement all APIs.
  const closeSignin = () =>
    closeSignInPrompt ? closeSignInPrompt() : router.push("/");
  const openSignup = () =>
    openSignUpPrompt ? openSignUpPrompt() : router.push("/signup");

  const providerSignin = async (id: (typeof authProviders)[number]["id"]) => {
    if (signInWithProvider) return await signInWithProvider(id);
    // Fallback to your own OAuth route
    window.location.href = `/api/auth/${id}`;
    return { error: undefined };
  };

  const credsSignin = async (email: string, password: string) => {
    if (signInWithCredentials)
      return await signInWithCredentials({ email, password });
    // Fallback to a REST endpoint you own
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      try {
        const data = await res.json();
        return { error: data?.error || "Invalid email or password" };
      } catch {
        return { error: "Invalid email or password" };
      }
    }
    return { error: undefined };
  };

  // ---------- UI state ----------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    const emailOk = /\S+@\S+\.\S+/.test(email);
    if (!emailOk) return "Please enter a valid email address.";
    if (!password) return "Please enter your password.";
    return "";
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const res = await credsSignin(email.trim(), password);
      if (res.error) {
        setError(res.error);
        return;
      }
      toast.success("Signed in! Welcome back 👋");
      closeSignin();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onProviderClick = async (id: (typeof authProviders)[number]["id"]) => {
    try {
      setIsLoading(true);
      setError("");
      const result = await providerSignin(id);
      if (result.error) setError(result.error);
      // For OAuth, redirect will usually occur automatically.
    } catch {
      setError(
        `Failed to sign in with ${authProviders.find((p) => p.id === id)?.name}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const onForgotPassword = async () => {
    if (!email) {
      setError("Enter your email above, then click ‘Forgot password?’");
      return;
    }
    const emailOk = /\S+@\S+\.\S+/.test(email);
    if (!emailOk) {
      setError("Please enter a valid email address first.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      if (resetPassword) {
        const r = await resetPassword(email.trim());
        if (r.error) {
          setError(r.error);
        } else {
          toast.success("Password reset email sent (check your inbox).");
        }
      } else {
        // Fallback to your REST endpoint
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        if (!res.ok) throw new Error();
        toast.success("Password reset email sent (check your inbox).");
      }
    } catch {
      setError("Could not start password reset. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setEmail("");
      setPassword("");
      setShowPass(false);
      setError("");
      setIsLoading(false);
      closeSignin();
    }
  };

  return (
    <Dialog open={!!isSignInPromptOpen} onOpenChange={handleClose}>
      <DialogContent className="font-handwritten max-w-sm">
        <DialogHeader className="text-center">
          <DialogTitle className="text-3xl">Welcome Back</DialogTitle>
          <DialogDescription className="text-base">
            Sign in to access your saved spots and check-ins.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Error banner */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* OAuth providers */}
          <div className="space-y-2">
            {authProviders.map((provider) => {
              const Icon = provider.icon;
              return (
                <Button
                  key={provider.id}
                  onClick={() => onProviderClick(provider.id)}
                  disabled={isLoading}
                  className={`w-full h-12 text-base ${provider.bgColor} ${provider.textColor} border ${provider.borderColor}`}
                  variant="outline"
                >
                  <Icon className="w-5 h-5 mr-2" />
                  Sign in with {provider.name}
                </Button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px bg-border flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="h-px bg-border flex-1" />
          </div>

          {/* Email + Password */}
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  className="pl-9 h-11"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Your password"
                  className="pl-9 pr-10 h-11"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  disabled={isLoading}
                  className="text-xs text-muted-foreground hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full h-11" disabled={isLoading}>
              Sign in
            </Button>
          </form>

          {/* Bottom actions */}
          <div className="text-center">
            <Button
              variant="ghost"
              onClick={openSignup}
              disabled={isLoading}
              className="text-sm"
            >
              Don&apos;t have an account? Create one
            </Button>
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground px-4">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </DialogContent>
    </Dialog>
  );
}
