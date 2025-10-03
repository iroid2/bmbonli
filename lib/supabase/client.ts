// import { createBrowserClient } from "@supabase/ssr"

// let supabaseClient: ReturnType<typeof createBrowserClient> | null = null

// export function createClient() {
//   if (!supabaseClient) {
//     const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
//     const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

//     console.log("[Supabase Client] Creating client with URL:", supabaseUrl ? "✓ Set" : "✗ Missing")
//     console.log("[Supabase Client] Creating client with Key:", supabaseAnonKey ? "✓ Set" : "✗ Missing")

//     if (!supabaseUrl || !supabaseAnonKey) {
//       throw new Error("Missing Supabase environment variables")
//     }

//     supabaseClient = createBrowserClient(supabaseUrl, supabaseAnonKey, {
//       auth: {
//         persistSession: true,
//         autoRefreshToken: true,
//         detectSessionInUrl: true,
//         flowType: "pkce",
//         storage: {
//           getItem: (key: string) => {
//             if (typeof window !== 'undefined') {
//               // Check if we're in a sign-out state
//               const isSignOutState = localStorage.getItem('auth-sign-out') === 'true'
//               if (isSignOutState && key.includes('session')) {
//                 console.log(`[Supabase] Blocking session restoration for key: ${key}`)
//                 return null
//               }
//               return localStorage.getItem(key)
//             }
//             return null
//           },
//           setItem: (key: string, value: string) => {
//             if (typeof window !== 'undefined') {
//               localStorage.setItem(key, value)
//               // Clear sign-out flag when setting new session
//               if (key.includes('session')) {
//                 localStorage.removeItem('auth-sign-out')
//               }
//             }
//           },
//           removeItem: (key: string) => {
//             if (typeof window !== 'undefined') {
//               localStorage.removeItem(key)
//             }
//           },
//         },
//       },
//     })

//     console.log("[Supabase Client] Client created successfully")
//   }
//   return supabaseClient
// }

import { createBrowserClient } from "@supabase/ssr";

let supabaseClient: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (!supabaseClient) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    console.log(
      "[Supabase Client] Creating client with URL:",
      supabaseUrl ? "✓ Set" : "✗ Missing"
    );
    console.log(
      "[Supabase Client] Creating client with Key:",
      supabaseAnonKey ? "✓ Set" : "✗ Missing"
    );

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("Missing Supabase environment variables");
    }

    supabaseClient = createBrowserClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce",
      },
    });

    console.log("[Supabase Client] Client created successfully");
  }
  return supabaseClient;
}
