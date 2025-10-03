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
import {
  Chrome,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  Lock,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";

// Provider configuration – extend as needed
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
  // modal state
  isSignUpPromptOpen?: boolean;
  closeSignUpPrompt?: () => void;
  openSignInPrompt?: () => void;
  // oauth
  signInWithProvider?: (providerId: "google") => Promise<{ error?: string }>;
  // credentials
  signUpWithCredentials?: (opts: {
    email: string;
    password: string;
  }) => Promise<{ error?: string }>;
};

export function SignUpPrompt() {
  const router = useRouter();
  const {
    isSignUpPromptOpen,
    closeSignUpPrompt,
    openSignInPrompt,
    signInWithProvider,
    signUpWithCredentials,
  } = useAuth() as unknown as UseAuthShape;

  // Fallbacks so we don’t break anything if your hook lacks these yet
  const openSignin = () =>
    openSignInPrompt ? openSignInPrompt() : router.push("/signin");
  const closeSignup = () =>
    closeSignUpPrompt ? closeSignUpPrompt() : router.push("/");

  const providerSignin = async (id: (typeof authProviders)[number]["id"]) => {
    if (signInWithProvider) return await signInWithProvider(id);
    // Fallback if you don’t have a hook method (adjust to your setup)
    window.location.href = `/api/auth/${id}`;
    return { error: undefined };
  };

  const credsSignup = async (email: string, password: string) => {
    if (signUpWithCredentials)
      return await signUpWithCredentials({ email, password });
    // Fallback to a REST endpoint you own
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      try {
        const data = await res.json();
        return { error: data?.error || "Failed to create account" };
      } catch {
        return { error: "Failed to create account" };
      }
    }
    return { error: undefined };
  };

  // UI state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    const emailOk = /\S+@\S+\.\S+/.test(email);
    if (!emailOk) return "Please enter a valid email address.";
    if (password.length < 8) return "Password must be at least 8 characters.";
    if (password !== confirm) return "Passwords do not match.";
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
      const res = await credsSignup(email.trim(), password);
      if (res.error) {
        setError(res.error);
        return;
      }
      toast.success(
        "Account created! Check your email if verification is required."
      );
      closeSignup();
      openSignin();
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
    } catch {
      setError(
        `Failed to sign up with ${authProviders.find((p) => p.id === id)?.name}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setEmail("");
      setPassword("");
      setConfirm("");
      setError("");
      setIsLoading(false);
      closeSignup();
    }
  };

  return (
    <Dialog open={!!isSignUpPromptOpen} onOpenChange={handleClose}>
      <DialogContent className="font-handwritten max-w-sm">
        <DialogHeader className="text-center">
          <DialogTitle className="text-3xl flex items-center justify-center gap-2">
            <UserPlus className="w-6 h-6" />
            Create your account
          </DialogTitle>
          <DialogDescription className="text-base">
            Save spots, check in, earn perks — join the BMD community.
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
                  Sign up with {provider.name}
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

          {/* Credentials form */}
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
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm" className="text-sm">
                Confirm password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  className="pl-9 pr-10 h-11"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  disabled={isLoading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full h-11" disabled={isLoading}>
              Create account
            </Button>
          </form>

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={openSignin}
              disabled={isLoading}
              className="text-sm"
            >
              Already have an account? Sign in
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
