"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { href: "/", label: "Explore", icon: Home },
  { href: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, openSignInPrompt } = useAuth();

  // Debug user data

  const [exploreItem, profileItem] = navItems;
  const ExploreIcon = exploreItem.icon;
  const ProfileIcon = profileItem.icon;

  const handleProtectedAction = (path: string) => {
    // Debug navigation intent and auth state
    if (user) {
      try {
        router.push(path);
      } catch (err) {
        console.error("[BottomNav] router.push error", err);
      }
    } else {
      openSignInPrompt();
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t border-border z-50 shadow-[0_-2px_10px_-3px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto h-full max-w-md">
        <div className="flex justify-around items-center h-full">
          {/* Left Nav Item */}
          <Link
            href={exploreItem.href}
            data-tab="explore"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <ExploreIcon
              className={cn(
                "h-6 w-6",
                pathname === exploreItem.href && "text-primary"
              )}
            />
            <span
              className={cn(
                "text-xs font-bold",
                pathname === exploreItem.href && "text-primary"
              )}
            >
              {exploreItem.label}
            </span>
          </Link>

          {/* Center Add Spot Button */}
          <Button
            size="lg"
            data-tab="plus"
            onClick={() => handleProtectedAction("/add-spot")}
            className="rounded-full h-16 w-16 text-lg shadow-xl border-2 border-border bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-transform hover:scale-105 flex items-center justify-center -mt-8"
          >
            <Plus className="w-8 h-8" />
            <span className="sr-only">Add a Spot</span>
          </Button>

          {/* Right Nav Item */}
          <button
            data-tab="profile"
            onClick={() => handleProtectedAction(profileItem.href)}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            {user ? (
              <Avatar className="h-7 w-7 border-2 border-primary">
                <AvatarImage
                  src={user.avatar_url || "/placeholder.svg"}
                  alt={user.full_name || "user"}
                />
                <AvatarFallback>
                  {user.full_name?.charAt(0) ?? "?"}
                </AvatarFallback>
              </Avatar>
            ) : (
              <ProfileIcon
                className={cn(
                  "h-6 w-6",
                  pathname === profileItem.href && user && "text-primary"
                )}
              />
            )}
            <span
              className={cn(
                "text-xs font-bold",
                pathname === profileItem.href && user && "text-primary"
              )}
            >
              {profileItem.label}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
