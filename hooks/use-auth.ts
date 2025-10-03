// // // @ts-nocheck
// // "use client";

// // import { createClient } from "@/lib/supabase/client";
// // import { clearAllAuthData } from "@/lib/supabase/auth";
// // import { create } from "zustand";
// // import { useEffect } from "react";
// // import type { Provider } from "@supabase/supabase-js";

// // type AuthUser = {
// //   id: string;
// //   email: string;
// //   full_name: string;
// //   avatar_url?: string;
// // };

// // type AuthState = {
// //   user: AuthUser | null;
// //   isLoading: boolean;
// //   isSignInPromptOpen: boolean;
// //   signInWithProvider: (provider: Provider) => Promise<{ error?: string }>;
// //   signOut: () => Promise<void>;
// //   openSignInPrompt: () => void;
// //   closeSignInPrompt: () => void;
// //   setUser: (user: AuthUser | null) => void;
// //   setLoading: (loading: boolean) => void;
// // };

// // export const useAuth = create<AuthState>((set, get) => ({
// //   user: null,
// //   isLoading: true,
// //   isSignInPromptOpen: false,
// //   signInWithProvider: async (provider: Provider) => {
// //     try {
// //       const startTime = Date.now();
// //       console.log(
// //         `[v0] 🚀 Starting ${provider} OAuth flow at ${new Date().toISOString()}`
// //       );

// //       const supabase = createClient();

// //       // Force localhost for development
// //       let redirectUrl: string;
// //       if (typeof window !== "undefined") {
// //         // Client-side: use window.location.origin (should be localhost:3000)
// //         redirectUrl = `${window.location.origin}/auth/callback`;
// //         console.log(
// //           `[v0] 🌐 Using client-side origin: ${window.location.origin}`
// //         );
// //       } else {
// //         // Server-side fallback
// //         redirectUrl = `${
// //           process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
// //         }/auth/callback`;
// //         console.log(
// //           `[v0] 🖥️ Using server-side URL: ${
// //             process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
// //           }`
// //         );
// //       }

// //       console.log(`[v0] 🔗 Final OAuth redirect URL: ${redirectUrl}`);

// //       const { error } = await supabase.auth.signInWithOAuth({
// //         provider,
// //         options: {
// //           redirectTo: redirectUrl,
// //         },
// //       });

// //       const duration = Date.now() - startTime;
// //       console.log(`[v0] ⏱️ OAuth initiation took ${duration}ms`);

// //       if (error) {
// //         console.error(`[v0] ❌ Error signing in with ${provider}:`, error);
// //         return { error: error.message };
// //       }

// //       console.log(
// //         `[v0] ✅ OAuth redirect initiated successfully for ${provider}`
// //       );
// //       return {};
// //     } catch (error) {
// //       console.error(
// //         `[v0] 💥 Unexpected error with ${provider} sign-in:`,
// //         error
// //       );
// //       return { error: "An unexpected error occurred" };
// //     }
// //   },
// //   signOut: async () => {
// //     try {
// //       const supabase = createClient();
// //       console.log("[Auth] signOut start - current user:", get().user?.email);

// //       // Clear auth state immediately to prevent race conditions
// //       set({ user: null, isSignInPromptOpen: false });

// //       // Set sign-out flag to prevent session restoration
// //       if (typeof window !== "undefined") {
// //         localStorage.setItem("auth-sign-out", "true");
// //       }

// //       // Sign out from Supabase with proper scope
// //       const { error } = await supabase.auth.signOut({ scope: "global" });

// //       if (error) {
// //         console.error("[Auth] signOut error from Supabase:", error);
// //         // Even if Supabase signOut fails, we've already cleared local state
// //       } else {
// //         console.log("[Auth] Supabase signOut successful");
// //       }

// //       // Clear all authentication data
// //       clearAllAuthData();

// //       console.log("[Auth] signOut done - auth state cleared");
// //     } catch (e) {
// //       console.error("[Auth] signOut error", e);
// //       // Even if there's an error, clear the local state
// //       set({ user: null, isSignInPromptOpen: false });
// //     }
// //   },
// //   openSignInPrompt: () => set({ isSignInPromptOpen: true }),
// //   closeSignInPrompt: () => set({ isSignInPromptOpen: false }),
// //   setUser: (user) => set({ user }),
// //   setLoading: (loading) => set({ isLoading: loading }),
// // }));

// // // Hook to initialize auth state
// // export function useAuthInitializer() {
// //   const { setUser, setLoading } = useAuth();

// //   useEffect(() => {
// //     // Listen for profile updates
// //     const handleProfileUpdate = async () => {
// //       console.log(
// //         "[v0] 🔄 Profile update event received, refreshing auth user"
// //       );
// //       const supabase = createClient();
// //       const {
// //         data: { user },
// //       } = await supabase.auth.getUser();
// //       if (user) {
// //         await loadUserProfile(user.id, setUser);
// //       }
// //     };

// //     window.addEventListener("profile-updated", handleProfileUpdate);

// //     return () => {
// //       window.removeEventListener("profile-updated", handleProfileUpdate);
// //     };
// //   }, [setUser]);

// //   useEffect(() => {
// //     const supabase = createClient();

// //     console.log(
// //       `[v0] 🔍 Checking initial session at ${new Date().toISOString()}`
// //     );
// //     const sessionStartTime = Date.now();

// //     // Get initial session
// //     supabase.auth.getSession().then(async ({ data: { session } }) => {
// //       const sessionDuration = Date.now() - sessionStartTime;
// //       console.log(`[v0] ⏱️ Initial session check took ${sessionDuration}ms`);

// //       if (session?.user) {
// //         console.log(`[v0] ✅ Initial session found for: ${session.user.email}`);
// //         console.log(`[v0] 📊 Session details:`, {
// //           userId: session.user.id,
// //           email: session.user.email,
// //           createdAt: session.user.created_at,
// //           lastSignIn: session.user.last_sign_in_at,
// //           expiresAt: session.expires_at,
// //         });

// //         // Prime user immediately from session so UI can navigate without waiting on DB
// //         const provisionalUser = {
// //           id: session.user.id,
// //           email: session.user.email ?? "",
// //           full_name:
// //             (session.user.user_metadata as any)?.full_name ||
// //             session.user.email?.split("@")[0] ||
// //             "User",
// //           avatar_url: (session.user.user_metadata as any)?.avatar_url,
// //         };

// //         console.log(
// //           `[v0] 🚀 Setting provisional user immediately:`,
// //           provisionalUser
// //         );
// //         useAuth.setState({
// //           user: provisionalUser,
// //           isSignInPromptOpen: false,
// //           isLoading: false,
// //         });

// //         const profileStartTime = Date.now();
// //         await loadUserProfile(session.user.id, setUser);
// //         const profileDuration = Date.now() - profileStartTime;
// //         console.log(`[v0] ⏱️ Profile loading took ${profileDuration}ms`);
// //       } else {
// //         console.log(`[v0] ❌ No initial session found`);
// //         setLoading(false);
// //       }
// //     });

// //     // Listen for auth changes
// //     const {
// //       data: { subscription },
// //     } = supabase.auth.onAuthStateChange(async (event, session) => {
// //       const changeStartTime = Date.now();
// //       console.log(
// //         `[v0] 🔄 Auth state change: ${event} for ${
// //           session?.user?.email || "no user"
// //         } at ${new Date().toISOString()}`
// //       );

// //       if (event === "SIGNED_OUT" || !session?.user) {
// //         // User signed out or no session
// //         console.log(`[v0] 👋 User signed out, clearing state`);
// //         setUser(null);
// //         setLoading(false);
// //         return;
// //       }

// //       if (session?.user) {
// //         console.log(`[v0] 📊 Auth change session details:`, {
// //           event,
// //           userId: session.user.id,
// //           email: session.user.email,
// //           createdAt: session.user.created_at,
// //           lastSignIn: session.user.last_sign_in_at,
// //           expiresAt: session.expires_at,
// //         });

// //         // Close modal and set a provisional user immediately
// //         const provisionalUser = {
// //           id: session.user.id,
// //           email: session.user.email ?? "",
// //           full_name:
// //             (session.user.user_metadata as any)?.full_name ||
// //             session.user.email?.split("@")[0] ||
// //             "User",
// //           avatar_url: (session.user.user_metadata as any)?.avatar_url,
// //         };

// //         console.log(
// //           `[v0] 🚀 Setting provisional user from auth change:`,
// //           provisionalUser
// //         );
// //         useAuth.setState({
// //           isSignInPromptOpen: false,
// //           isLoading: false,
// //           user: provisionalUser,
// //         });

// //         const profileStartTime = Date.now();
// //         await loadUserProfile(session.user.id, setUser);
// //         const profileDuration = Date.now() - profileStartTime;
// //         const totalDuration = Date.now() - changeStartTime;
// //         console.log(
// //           `[v0] ⏱️ Auth change profile loading took ${profileDuration}ms, total auth change took ${totalDuration}ms`
// //         );
// //       }
// //     });

// //     return () => subscription.unsubscribe();
// //   }, [setUser, setLoading]);
// // }

// // // Helper function to load user profile
// // async function loadUserProfile(
// //   userId: string,
// //   setUser: (user: AuthUser | null) => void
// // ) {
// //   const supabase = createClient();

// //   try {
// //     console.log(`[v0] 🔍 Loading profile for user: ${userId}`);
// //     const profileStartTime = Date.now();

// //     const { data: profile, error } = await supabase
// //       .from("profiles")
// //       .select("*")
// //       .eq("id", userId)
// //       .single();

// //     const profileQueryDuration = Date.now() - profileStartTime;
// //     console.log(`[v0] ⏱️ Profile query took ${profileQueryDuration}ms`);

// //     if (error) {
// //       console.error(`[v0] ❌ Error loading profile:`, error);

// //       // If profile doesn't exist, try to get user info from auth and create profile
// //       const {
// //         data: { user },
// //       } = await supabase.auth.getUser();
// //       if (user) {
// //         console.log(`[v0] 🔄 Creating missing profile for user: ${user.email}`);
// //         const createStartTime = Date.now();

// //         const { data: newProfile, error: createError } = await supabase
// //           .from("profiles")
// //           .insert({
// //             id: user.id,
// //             email: user.email!,
// //             full_name:
// //               user.user_metadata?.full_name ||
// //               user.email?.split("@")[0] ||
// //               "User",
// //             avatar_url: user.user_metadata?.avatar_url,
// //           })
// //           .select()
// //           .single();

// //         const createDuration = Date.now() - createStartTime;
// //         console.log(`[v0] ⏱️ Profile creation took ${createDuration}ms`);

// //         if (newProfile && !createError) {
// //           console.log(`[v0] ✅ Profile created successfully:`, {
// //             id: newProfile.id,
// //             email: newProfile.email,
// //             full_name: newProfile.full_name,
// //           });
// //           setUser({
// //             id: newProfile.id,
// //             email: newProfile.email,
// //             full_name: newProfile.full_name,
// //             avatar_url: newProfile.avatar_url,
// //           });
// //         } else {
// //           console.error(`[v0] ❌ Failed to create profile:`, createError);
// //           // Fallback to session user so app remains usable (MVP tolerance)
// //           const fallbackUser = {
// //             id: user.id,
// //             email: user.email ?? "",
// //             full_name:
// //               (user.user_metadata as any)?.full_name ||
// //               user.email?.split("@")[0] ||
// //               "User",
// //             avatar_url: (user.user_metadata as any)?.avatar_url,
// //           };
// //           console.log(`[v0] 🔄 Using fallback user:`, fallbackUser);
// //           setUser(fallbackUser);
// //         }
// //       }
// //       return;
// //     }

// //     if (profile) {
// //       console.log(`[v0] ✅ Profile loaded successfully:`, {
// //         id: profile.id,
// //         email: profile.email,
// //         full_name: profile.full_name,
// //         hasAvatar: !!profile.avatar_url,
// //       });
// //       setUser({
// //         id: profile.id,
// //         email: profile.email,
// //         full_name: profile.full_name,
// //         avatar_url: profile.avatar_url,
// //       });
// //     } else {
// //       // No profile row returned but no error: fallback to session user
// //       const {
// //         data: { user },
// //       } = await supabase.auth.getUser();
// //       if (user) {
// //         console.log(`[v0] ⚠️ No profile row; using session fallback`);
// //         const fallbackUser = {
// //           id: user.id,
// //           email: user.email ?? "",
// //           full_name:
// //             (user.user_metadata as any)?.full_name ||
// //             user.email?.split("@")[0] ||
// //             "User",
// //           avatar_url: (user.user_metadata as any)?.avatar_url,
// //         };
// //         console.log(`[v0] 🔄 Session fallback user:`, fallbackUser);
// //         setUser(fallbackUser);
// //       }
// //     }
// //   } catch (error) {
// //     console.error(`[v0] 💥 Unexpected error loading profile:`, error);
// //     // Last-resort fallback to session user
// //     const supabase2 = createClient();
// //     const {
// //       data: { user },
// //     } = await supabase2.auth.getUser();
// //     if (user) {
// //       const emergencyUser = {
// //         id: user.id,
// //         email: user.email ?? "",
// //         full_name:
// //           (user.user_metadata as any)?.full_name ||
// //           user.email?.split("@")[0] ||
// //           "User",
// //         avatar_url: (user.user_metadata as any)?.avatar_url,
// //       };
// //       console.log(`[v0] 🚨 Emergency fallback user:`, emergencyUser);
// //       setUser(emergencyUser);
// //     }
// //   }
// // }

// // @ts-nocheck
// // @ts-nocheck
// "use client";

// import { createClient } from "@/lib/supabase/client";
// import { clearAllAuthData } from "@/lib/supabase/auth";
// import { create } from "zustand";
// import { persist, subscribeWithSelector } from "zustand/middleware";
// import { useEffect } from "react";
// import type { Provider } from "@supabase/supabase-js";

// type AuthUser = {
//   id: string;
//   email: string;
//   full_name: string;
//   avatar_url?: string;
// };

// type AuthState = {
//   user: AuthUser | null;
//   isLoading: boolean;
//   isSignInPromptOpen: boolean;
//   signInWithProvider: (provider: Provider) => Promise<{ error?: string }>;
//   signOut: () => Promise<void>;
//   openSignInPrompt: () => void;
//   closeSignInPrompt: () => void;
//   setUser: (user: AuthUser | null) => void;
//   setLoading: (loading: boolean) => void;
// };

// export const useAuth = create<AuthState>()(
//   subscribeWithSelector(
//     persist(
//       (set, get) => ({
//         user: null,
//         isLoading: true,
//         isSignInPromptOpen: false,
//         signInWithProvider: async (provider: Provider) => {
//           try {
//             const startTime = Date.now();
//             console.log(
//               `[v0] 🚀 Starting ${provider} OAuth flow at ${new Date().toISOString()}`
//             );

//             const supabase = createClient();

//             // Force localhost for development
//             let redirectUrl: string;
//             if (typeof window !== "undefined") {
//               // Client-side: use window.location.origin (should be localhost:3000)
//               redirectUrl = `${window.location.origin}/auth/callback`;
//               console.log(
//                 `[v0] 🌐 Using client-side origin: ${window.location.origin}`
//               );
//             } else {
//               // Server-side fallback
//               redirectUrl = `${
//                 process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
//               }/auth/callback`;
//               console.log(
//                 `[v0] 🖥️ Using server-side URL: ${
//                   process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
//                 }`
//               );
//             }

//             console.log(`[v0] 🔗 Final OAuth redirect URL: ${redirectUrl}`);

//             const { error } = await supabase.auth.signInWithOAuth({
//               provider,
//               options: {
//                 redirectTo: redirectUrl,
//               },
//             });

//             const duration = Date.now() - startTime;
//             console.log(`[v0] ⏱️ OAuth initiation took ${duration}ms`);

//             if (error) {
//               console.error(
//                 `[v0] ❌ Error signing in with ${provider}:`,
//                 error
//               );
//               return { error: error.message };
//             }

//             console.log(
//               `[v0] ✅ OAuth redirect initiated successfully for ${provider}`
//             );
//             return {};
//           } catch (error) {
//             console.error(
//               `[v0] 💥 Unexpected error with ${provider} sign-in:`,
//               error
//             );
//             return { error: "An unexpected error occurred" };
//           }
//         },
//         signOut: async () => {
//           try {
//             const supabase = createClient();
//             console.log(
//               "[Auth] signOut start - current user:",
//               get().user?.email
//             );

//             // Clear auth state immediately to prevent race conditions
//             set({ user: null, isSignInPromptOpen: false });

//             // Sign out from Supabase with proper scope
//             const { error } = await supabase.auth.signOut({ scope: "global" });

//             if (error) {
//               console.error("[Auth] signOut error from Supabase:", error);
//               // Even if Supabase signOut fails, we've already cleared local state
//             } else {
//               console.log("[Auth] Supabase signOut successful");
//             }

//             // Clear all authentication data
//             clearAllAuthData();

//             console.log("[Auth] signOut done - auth state cleared");
//           } catch (e) {
//             console.error("[Auth] signOut error", e);
//             // Even if there's an error, clear the local state
//             set({ user: null, isSignInPromptOpen: false });
//           }
//         },
//         openSignInPrompt: () => set({ isSignInPromptOpen: true }),
//         closeSignInPrompt: () => set({ isSignInPromptOpen: false }),
//         setUser: (user) => set({ user }),
//         setLoading: (loading) => set({ isLoading: loading }),
//       }),
//       {
//         name: "auth-storage", // unique name
//         partialize: (state) => ({
//           user: state.user,
//           // Don't persist loading states or modal states across tabs
//         }),
//       }
//     )
//   )
// );

// // Hook to initialize auth state
// export function useAuthInitializer() {
//   const { setUser, setLoading, user } = useAuth();

//   useEffect(() => {
//     // Listen for profile updates
//     const handleProfileUpdate = async () => {
//       console.log(
//         "[v0] 🔄 Profile update event received, refreshing auth user"
//       );
//       const supabase = createClient();
//       const {
//         data: { user },
//       } = await supabase.auth.getUser();
//       if (user) {
//         await loadUserProfile(user.id, setUser);
//       }
//     };

//     window.addEventListener("profile-updated", handleProfileUpdate);

//     return () => {
//       window.removeEventListener("profile-updated", handleProfileUpdate);
//     };
//   }, [setUser]);

//   useEffect(() => {
//     const supabase = createClient();

//     console.log(
//       `[v0] 🔍 Checking initial session at ${new Date().toISOString()}`
//     );
//     console.log(`[v0] 📦 Current persisted user:`, user ? user.email : "none");
//     const sessionStartTime = Date.now();

//     // Get initial session
//     supabase.auth.getSession().then(async ({ data: { session } }) => {
//       const sessionDuration = Date.now() - sessionStartTime;
//       console.log(`[v0] ⏱️ Initial session check took ${sessionDuration}ms`);

//       if (session?.user) {
//         console.log(`[v0] ✅ Initial session found for: ${session.user.email}`);
//         console.log(`[v0] 📊 Session details:`, {
//           userId: session.user.id,
//           email: session.user.email,
//           createdAt: session.user.created_at,
//           lastSignIn: session.user.last_sign_in_at,
//           expiresAt: session.expires_at,
//         });

//         // If we already have the right user persisted, just update loading state
//         if (user && user.id === session.user.id) {
//           console.log(
//             `[v0] 📦 User already persisted, just clearing loading state`
//           );
//           setLoading(false);
//           return;
//         }

//         // Prime user immediately from session so UI can navigate without waiting on DB
//         const provisionalUser = {
//           id: session.user.id,
//           email: session.user.email ?? "",
//           full_name:
//             (session.user.user_metadata as any)?.full_name ||
//             session.user.email?.split("@")[0] ||
//             "User",
//           avatar_url: (session.user.user_metadata as any)?.avatar_url,
//         };

//         console.log(
//           `[v0] 🚀 Setting provisional user immediately:`,
//           provisionalUser
//         );
//         useAuth.setState({
//           user: provisionalUser,
//           isSignInPromptOpen: false,
//           isLoading: false,
//         });

//         const profileStartTime = Date.now();
//         await loadUserProfile(session.user.id, setUser);
//         const profileDuration = Date.now() - profileStartTime;
//         console.log(`[v0] ⏱️ Profile loading took ${profileDuration}ms`);
//       } else {
//         console.log(`[v0] ❌ No initial session found`);
//         // Clear any stale persisted user if no session exists
//         if (user) {
//           console.log(`[v0] 🧹 Clearing stale persisted user`);
//           setUser(null);
//         }
//         setLoading(false);
//       }
//     });

//     // Listen for auth changes
//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange(async (event, session) => {
//       const changeStartTime = Date.now();
//       console.log(
//         `[v0] 🔄 Auth state change: ${event} for ${
//           session?.user?.email || "no user"
//         } at ${new Date().toISOString()}`
//       );

//       if (event === "SIGNED_OUT" || !session?.user) {
//         // User signed out or no session
//         console.log(`[v0] 👋 User signed out, clearing state`);
//         setUser(null);
//         setLoading(false);
//         return;
//       }

//       if (session?.user) {
//         console.log(`[v0] 📊 Auth change session details:`, {
//           event,
//           userId: session.user.id,
//           email: session.user.email,
//           createdAt: session.user.created_at,
//           lastSignIn: session.user.last_sign_in_at,
//           expiresAt: session.expires_at,
//         });

//         // Close modal and set a provisional user immediately
//         const provisionalUser = {
//           id: session.user.id,
//           email: session.user.email ?? "",
//           full_name:
//             (session.user.user_metadata as any)?.full_name ||
//             session.user.email?.split("@")[0] ||
//             "User",
//           avatar_url: (session.user.user_metadata as any)?.avatar_url,
//         };

//         console.log(
//           `[v0] 🚀 Setting provisional user from auth change:`,
//           provisionalUser
//         );
//         useAuth.setState({
//           isSignInPromptOpen: false,
//           isLoading: false,
//           user: provisionalUser,
//         });

//         const profileStartTime = Date.now();
//         await loadUserProfile(session.user.id, setUser);
//         const profileDuration = Date.now() - profileStartTime;
//         const totalDuration = Date.now() - changeStartTime;
//         console.log(
//           `[v0] ⏱️ Auth change profile loading took ${profileDuration}ms, total auth change took ${totalDuration}ms`
//         );
//       }
//     });

//     return () => subscription.unsubscribe();
//   }, [setUser, setLoading, user]);
// }

// // Helper function to load user profile
// async function loadUserProfile(
//   userId: string,
//   setUser: (user: AuthUser | null) => void
// ) {
//   const supabase = createClient();

//   try {
//     console.log(`[v0] 🔍 Loading profile for user: ${userId}`);
//     const profileStartTime = Date.now();

//     const { data: profile, error } = await supabase
//       .from("profiles")
//       .select("*")
//       .eq("id", userId)
//       .single();

//     const profileQueryDuration = Date.now() - profileStartTime;
//     console.log(`[v0] ⏱️ Profile query took ${profileQueryDuration}ms`);

//     if (error) {
//       console.error(`[v0] ❌ Error loading profile:`, error);

//       // If profile doesn't exist, try to get user info from auth and create profile
//       const {
//         data: { user },
//       } = await supabase.auth.getUser();
//       if (user) {
//         console.log(`[v0] 🔄 Creating missing profile for user: ${user.email}`);
//         const createStartTime = Date.now();

//         const { data: newProfile, error: createError } = await supabase
//           .from("profiles")
//           .insert({
//             id: user.id,
//             email: user.email!,
//             full_name:
//               user.user_metadata?.full_name ||
//               user.email?.split("@")[0] ||
//               "User",
//             avatar_url: user.user_metadata?.avatar_url,
//           })
//           .select()
//           .single();

//         const createDuration = Date.now() - createStartTime;
//         console.log(`[v0] ⏱️ Profile creation took ${createDuration}ms`);

//         if (newProfile && !createError) {
//           console.log(`[v0] ✅ Profile created successfully:`, {
//             id: newProfile.id,
//             email: newProfile.email,
//             full_name: newProfile.full_name,
//           });
//           setUser({
//             id: newProfile.id,
//             email: newProfile.email,
//             full_name: newProfile.full_name,
//             avatar_url: newProfile.avatar_url,
//           });
//         } else {
//           console.error(`[v0] ❌ Failed to create profile:`, createError);
//           // Fallback to session user so app remains usable (MVP tolerance)
//           const fallbackUser = {
//             id: user.id,
//             email: user.email ?? "",
//             full_name:
//               (user.user_metadata as any)?.full_name ||
//               user.email?.split("@")[0] ||
//               "User",
//             avatar_url: (user.user_metadata as any)?.avatar_url,
//           };
//           console.log(`[v0] 🔄 Using fallback user:`, fallbackUser);
//           setUser(fallbackUser);
//         }
//       }
//       return;
//     }

//     if (profile) {
//       console.log(`[v0] ✅ Profile loaded successfully:`, {
//         id: profile.id,
//         email: profile.email,
//         full_name: profile.full_name,
//         hasAvatar: !!profile.avatar_url,
//       });
//       setUser({
//         id: profile.id,
//         email: profile.email,
//         full_name: profile.full_name,
//         avatar_url: profile.avatar_url,
//       });
//     } else {
//       // No profile row returned but no error: fallback to session user
//       const {
//         data: { user },
//       } = await supabase.auth.getUser();
//       if (user) {
//         console.log(`[v0] ⚠️ No profile row; using session fallback`);
//         const fallbackUser = {
//           id: user.id,
//           email: user.email ?? "",
//           full_name:
//             (user.user_metadata as any)?.full_name ||
//             user.email?.split("@")[0] ||
//             "User",
//           avatar_url: (user.user_metadata as any)?.avatar_url,
//         };
//         console.log(`[v0] 🔄 Session fallback user:`, fallbackUser);
//         setUser(fallbackUser);
//       }
//     }
//   } catch (error) {
//     console.error(`[v0] 💥 Unexpected error loading profile:`, error);
//     // Last-resort fallback to session user
//     const supabase2 = createClient();
//     const {
//       data: { user },
//     } = await supabase2.auth.getUser();
//     if (user) {
//       const emergencyUser = {
//         id: user.id,
//         email: user.email ?? "",
//         full_name:
//           (user.user_metadata as any)?.full_name ||
//           user.email?.split("@")[0] ||
//           "User",
//         avatar_url: (user.user_metadata as any)?.avatar_url,
//       };
//       console.log(`[v0] 🚨 Emergency fallback user:`, emergencyUser);
//       setUser(emergencyUser);
//     }
//   }
// }
// hooks/use-auth.ts
"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist, subscribeWithSelector } from "zustand/middleware";
import { createClient } from "@/lib/supabase/client";
import { clearAllAuthData } from "@/lib/supabase/auth";
import type { Provider, Session, AuthChangeEvent } from "@supabase/supabase-js";

/** ---------- Types ---------- */
export type AuthUser = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
};

type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;

  // Modals
  isSignInPromptOpen: boolean;
  isSignUpPromptOpen: boolean;

  // Actions
  signInWithProvider: (provider: Provider) => Promise<{ error?: string }>;
  signUpWithCredentials: (opts: {
    email: string;
    password: string;
  }) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;

  // Modal controls
  openSignInPrompt: () => void;
  closeSignInPrompt: () => void;
  openSignUpPrompt: () => void;
  closeSignUpPrompt: () => void;

  // State setters
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
};

/** ---------- Store ---------- */
export const useAuth = create<AuthState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        user: null,
        isLoading: true,

        // Modals
        isSignInPromptOpen: false,
        isSignUpPromptOpen: false,

        /** OAuth sign-in */
        signInWithProvider: async (provider: Provider) => {
          try {
            const startTime = Date.now();
            console.log(
              `[v0] 🚀 Starting ${provider} OAuth flow at ${new Date().toISOString()}`
            );

            const supabase = createClient();

            // Build redirect URL for both dev & prod
            const redirectUrl =
              typeof window !== "undefined"
                ? `${window.location.origin}/auth/callback`
                : `${
                    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
                  }/auth/callback`;

            console.log(`[v0] 🔗 OAuth redirect URL: ${redirectUrl}`);

            const { error } = await supabase.auth.signInWithOAuth({
              provider,
              options: { redirectTo: redirectUrl },
            });

            console.log(
              `[v0] ⏱️ OAuth initiation took ${Date.now() - startTime}ms`
            );

            if (error) {
              console.error(`[v0] ❌ OAuth error (${provider}):`, error);
              return { error: error.message };
            }

            console.log(
              `[v0] ✅ OAuth redirect initiated successfully for ${provider}`
            );
            return {};
          } catch (err) {
            console.error(`[v0] 💥 Unexpected OAuth error:`, err);
            return { error: "An unexpected error occurred" };
          }
        },

        /** Email/password sign-up */
        signUpWithCredentials: async ({
          email,
          password,
        }: {
          email: string;
          password: string;
        }) => {
          const supabase = createClient();
          try {
            console.log(
              `[v0] ✍️ Credentials signup start for ${email} at ${new Date().toISOString()}`
            );

            const emailRedirectTo =
              typeof window !== "undefined"
                ? `${window.location.origin}/auth/callback`
                : `${
                    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
                  }/auth/callback`;

            console.log(
              `[v0] 🔗 Email verification redirect: ${emailRedirectTo}`
            );

            const started = Date.now();
            const { data, error } = await supabase.auth.signUp({
              email,
              password,
              options: { emailRedirectTo },
            });
            console.log(
              `[v0] ⏱️ signUp() returned in ${Date.now() - started}ms`
            );

            if (error) {
              console.error("[v0] ❌ Supabase signUp error:", error);
              if (error.message?.toLowerCase().includes("already")) {
                return { error: "An account with this email already exists." };
              }
              return { error: error.message || "Failed to create account." };
            }

            // Optimistic profile upsert (may be blocked by RLS before email confirmation; that's okay)
            if (data?.user) {
              try {
                const { error: upsertErr } = await supabase
                  .from("profiles")
                  .upsert(
                    {
                      id: data.user.id,
                      email: data.user.email!,
                      full_name:
                        (data.user.user_metadata as any)?.full_name ||
                        data.user.email?.split("@")[0] ||
                        "User",
                      avatar_url: (data.user.user_metadata as any)?.avatar_url,
                    },
                    { onConflict: "id" }
                  );

                if (upsertErr) {
                  console.warn(
                    "[v0] ⚠️ Profile upsert skipped/failed (usually fine pre-confirm):",
                    upsertErr.message
                  );
                } else {
                  console.log("[v0] ✅ Profile upserted after signup");
                }
              } catch (e) {
                console.warn("[v0] ⚠️ Profile upsert threw (non-fatal):", e);
              }
            }

            // Don’t set user here; initializer/onAuthStateChange will hydrate once session exists.
            return {};
          } catch (e) {
            console.error("[v0] 💥 Unexpected credentials signup error:", e);
            return { error: "Something went wrong. Please try again." };
          }
        },

        /** Sign out */
        signOut: async () => {
          try {
            const supabase = createClient();
            console.log(
              "[Auth] signOut start - current user:",
              get().user?.email
            );

            // Clear local state ASAP
            set({
              user: null,
              isSignInPromptOpen: false,
              isSignUpPromptOpen: false,
            });

            const { error } = await supabase.auth.signOut({ scope: "global" });
            if (error) {
              console.error("[Auth] signOut error from Supabase:", error);
            } else {
              console.log("[Auth] Supabase signOut successful");
            }

            clearAllAuthData();
            console.log("[Auth] signOut done - auth state cleared");
          } catch (e) {
            console.error("[Auth] signOut error", e);
            set({
              user: null,
              isSignInPromptOpen: false,
              isSignUpPromptOpen: false,
            });
          }
        },

        // Modal controls
        openSignInPrompt: () => set({ isSignInPromptOpen: true }),
        closeSignInPrompt: () => set({ isSignInPromptOpen: false }),
        openSignUpPrompt: () => set({ isSignUpPromptOpen: true }),
        closeSignUpPrompt: () => set({ isSignUpPromptOpen: false }),

        // Setters
        setUser: (user) => set({ user }),
        setLoading: (isLoading) => set({ isLoading }),
      }),
      {
        name: "auth-storage",
        partialize: (state) => ({
          // Only persist the user object (not loading/modal states)
          user: state.user,
        }),
      }
    )
  )
);

/** ---------- Initializer Hook ---------- */
export function useAuthInitializer() {
  const { setUser, setLoading, user } = useAuth();

  useEffect(() => {
    // Profile updated event → refresh profile
    const handleProfileUpdate = async () => {
      console.log(
        "[v0] 🔄 Profile update event received, refreshing auth user"
      );
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await loadUserProfile(user.id, setUser);
      }
    };

    window.addEventListener("profile-updated", handleProfileUpdate);
    return () =>
      window.removeEventListener("profile-updated", handleProfileUpdate);
  }, [setUser]);

  useEffect(() => {
    const supabase = createClient();

    (async () => {
      console.log(
        `[v0] 🔍 Checking initial session at ${new Date().toISOString()}`
      );
      console.log(
        `[v0] 📦 Current persisted user:`,
        user ? user.email : "none"
      );

      const sessionStartTime = Date.now();
      const {
        data: { session: initialSession },
      } = await supabase.auth.getSession();
      console.log(
        `[v0] ⏱️ Initial session check took ${Date.now() - sessionStartTime}ms`
      );

      if (initialSession?.user) {
        console.log(
          `[v0] ✅ Initial session for: ${initialSession.user.email}`
        );
        console.log(`[v0] 📊 Session details:`, {
          userId: initialSession.user.id,
          email: initialSession.user.email,
          createdAt: initialSession.user.created_at,
          lastSignIn: initialSession.user.last_sign_in_at,
          expiresAt: initialSession.expires_at,
        });

        if (user && user.id === initialSession.user.id) {
          console.log(`[v0] 📦 User already persisted, clearing loading state`);
          setLoading(false);
          return;
        }

        const provisionalUser: AuthUser = {
          id: initialSession.user.id,
          email: initialSession.user.email ?? "",
          full_name:
            (initialSession.user.user_metadata as any)?.full_name ||
            initialSession.user.email?.split("@")[0] ||
            "User",
          avatar_url: (initialSession.user.user_metadata as any)?.avatar_url,
        };

        console.log(
          `[v0] 🚀 Setting provisional user immediately:`,
          provisionalUser
        );
        useAuth.setState({
          user: provisionalUser,
          isSignInPromptOpen: false,
          isSignUpPromptOpen: false,
          isLoading: false,
        });

        const profileStartTime = Date.now();
        await loadUserProfile(initialSession.user.id, setUser);
        console.log(
          `[v0] ⏱️ Profile loading took ${Date.now() - profileStartTime}ms`
        );
      } else {
        console.log(`[v0] ❌ No initial session found`);
        if (user) {
          console.log(`[v0] 🧹 Clearing stale persisted user`);
          setUser(null);
        }
        setLoading(false);
      }
    })();

    // Typed auth change listener
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, sess: Session | null) => {
        const changeStartTime = Date.now();
        console.log(
          `[v0] 🔄 Auth state change: ${event} for ${
            sess?.user?.email || "no user"
          } @ ${new Date().toISOString()}`
        );

        if (event === "SIGNED_OUT" || !sess?.user) {
          console.log(`[v0] 👋 User signed out, clearing state`);
          setUser(null);
          setLoading(false);
          return;
        }

        console.log(`[v0] 📊 Auth change session details:`, {
          event,
          userId: sess.user.id,
          email: sess.user.email,
          createdAt: sess.user.created_at,
          lastSignIn: sess.user.last_sign_in_at,
          expiresAt: sess.expires_at,
        });

        const provisionalUser: AuthUser = {
          id: sess.user.id,
          email: sess.user.email ?? "",
          full_name:
            (sess.user.user_metadata as any)?.full_name ||
            sess.user.email?.split("@")[0] ||
            "User",
          avatar_url: (sess.user.user_metadata as any)?.avatar_url,
        };

        console.log(
          `[v0] 🚀 Setting provisional user from auth change:`,
          provisionalUser
        );
        useAuth.setState({
          isSignInPromptOpen: false,
          isSignUpPromptOpen: false,
          isLoading: false,
          user: provisionalUser,
        });

        const profileStartTime = Date.now();
        await loadUserProfile(sess.user.id, setUser);
        const profileDuration = Date.now() - profileStartTime;
        const totalDuration = Date.now() - changeStartTime;
        console.log(
          `[v0] ⏱️ Profile load: ${profileDuration}ms, total auth change: ${totalDuration}ms`
        );
      }
    );

    return () => subscription.unsubscribe();
  }, [setUser, setLoading, user]);
}

/** ---------- Profile Loader ---------- */
async function loadUserProfile(
  userId: string,
  setUser: (user: AuthUser | null) => void
) {
  const supabase = createClient();

  try {
    console.log(`[v0] 🔍 Loading profile for user: ${userId}`);
    const profileStartTime = Date.now();

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    console.log(
      `[v0] ⏱️ Profile query took ${Date.now() - profileStartTime}ms`
    );

    if (error) {
      console.error(`[v0] ❌ Error loading profile:`, error);

      // Try to create it from auth user
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        console.log(`[v0] 🔄 Creating missing profile for: ${user.email}`);
        const createStartTime = Date.now();

        const { data: newProfile, error: createError } = await supabase
          .from("profiles")
          .insert({
            id: user.id,
            email: user.email!,
            full_name:
              user.user_metadata?.full_name ||
              user.email?.split("@")[0] ||
              "User",
            avatar_url: user.user_metadata?.avatar_url,
          })
          .select()
          .single();

        console.log(
          `[v0] ⏱️ Profile creation took ${Date.now() - createStartTime}ms`
        );

        if (newProfile && !createError) {
          console.log(`[v0] ✅ Profile created:`, {
            id: newProfile.id,
            email: newProfile.email,
            full_name: newProfile.full_name,
          });
          setUser({
            id: newProfile.id,
            email: newProfile.email,
            full_name: newProfile.full_name,
            avatar_url: newProfile.avatar_url,
          });
        } else {
          console.error(`[v0] ❌ Failed to create profile:`, createError);
          // Fallback to session user (MVP tolerance)
          const emergency = await supabase.auth.getUser();
          const u = emergency.data.user;
          if (u) {
            const fallbackUser: AuthUser = {
              id: u.id,
              email: u.email ?? "",
              full_name:
                (u.user_metadata as any)?.full_name ||
                u.email?.split("@")[0] ||
                "User",
              avatar_url: (u.user_metadata as any)?.avatar_url,
            };
            console.log(`[v0] 🔄 Using fallback user:`, fallbackUser);
            setUser(fallbackUser);
          }
        }
      }
      return;
    }

    if (profile) {
      console.log(`[v0] ✅ Profile loaded:`, {
        id: profile.id,
        email: profile.email,
        full_name: profile.full_name,
        hasAvatar: !!profile.avatar_url,
      });
      setUser({
        id: profile.id,
        email: profile.email,
        full_name: profile.full_name,
        avatar_url: profile.avatar_url,
      });
      return;
    }

    // No profile but no error: fallback to session user
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      console.log(`[v0] ⚠️ No profile row; using session fallback`);
      setUser({
        id: user.id,
        email: user.email ?? "",
        full_name:
          (user.user_metadata as any)?.full_name ||
          user.email?.split("@")[0] ||
          "User",
        avatar_url: (user.user_metadata as any)?.avatar_url,
      });
    }
  } catch (err) {
    console.error(`[v0] 💥 Unexpected error loading profile:`, err);
    // Last-resort fallback to session user
    const supabase2 = createClient();
    const {
      data: { user },
    } = await supabase2.auth.getUser();
    if (user) {
      const emergencyUser: AuthUser = {
        id: user.id,
        email: user.email ?? "",
        full_name:
          (user.user_metadata as any)?.full_name ||
          user.email?.split("@")[0] ||
          "User",
        avatar_url: (user.user_metadata as any)?.avatar_url,
      };
      console.log(`[v0] 🚨 Emergency fallback user:`, emergencyUser);
      setUser(emergencyUser);
    }
  }
}
