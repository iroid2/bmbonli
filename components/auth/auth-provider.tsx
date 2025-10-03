// @ts-nocheck
"use client";

import type React from "react";
import { SignInPrompt } from "@/components/auth/sign-in-prompt";
import { useAuth, useAuthInitializer } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { ProfileCompletionPopup } from "@/components/auth/profile-completion-popup";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  useAuthInitializer();
  const { user } = useAuth();
  const [showProfileCompletion, setShowProfileCompletion] = useState(false);
  const [profileDefaults, setProfileDefaults] = useState<{
    university?: string;
    work?: string;
    bio?: string;
    avatar_url?: string;
  }>({});

  useEffect(() => {
    function openOnEdit() {
      setShowProfileCompletion(true);
    }
    window.addEventListener(
      "open-profile-completion",
      openOnEdit as EventListener
    );
    return () =>
      window.removeEventListener(
        "open-profile-completion",
        openOnEdit as EventListener
      );
  }, []);

  useEffect(() => {
    // Trigger on first visit after OAuth redirect (?welcome=true) or if profile incomplete
    const url = new URL(window.location.href);
    const hasWelcomeFlag = url.searchParams.get("welcome") === "true";

    async function checkProfile() {
      if (!user) return;
      try {
        const res = await fetch("/api/me/profile");
        if (res.ok) {
          const data = await res.json();
          const profile = data.profile;
          setProfileDefaults({
            university: profile?.university ?? "",
            work: profile?.work ?? "",
            bio: profile?.bio ?? "",
            avatar_url: profile?.avatar_url ?? undefined,
          });
          // Only show onboarding for truly new users (welcome flag) or if profile is completely empty
          // Don't show it again if user has already filled out some fields
          const isCompletelyNew =
            !profile?.university && !profile?.work && !profile?.bio;
          const isRecentUser =
            user.created_at &&
            new Date(user.created_at) > new Date(Date.now() - 10 * 60 * 1000); // 10 minutes

          if (hasWelcomeFlag || (isCompletelyNew && isRecentUser)) {
            setShowProfileCompletion(true);
            // Clean welcome flag from URL so it doesn't re-open later
            if (hasWelcomeFlag) {
              url.searchParams.delete("welcome");
              window.history.replaceState({}, "", url.toString());
            }
          }
        }
      } catch {}
    }

    checkProfile();
  }, [user]);

  return (
    <>
      {children}
      <SignInPrompt />
      <ProfileCompletionPopup
        isOpen={showProfileCompletion}
        onClose={() => setShowProfileCompletion(false)}
        onComplete={() => setShowProfileCompletion(false)}
        initialUniversity={profileDefaults.university}
        initialWork={profileDefaults.work}
        initialBio={profileDefaults.bio}
        initialAvatarUrl={profileDefaults.avatar_url}
      />
    </>
  );
}
