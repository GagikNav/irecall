// import { Stack } from "expo-router";
// export default function RootLayout() {
//   return <Stack />;
// }

import '@/styles/global.css'
import { authClient } from '@/lib/auth-client'
import { ConvexBetterAuthProvider } from '@convex-dev/better-auth/react'
import { ConvexReactClient } from 'convex/react'
import { Slot } from 'expo-router'
import { StrictMode } from 'react'

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL as string, {
  // Optionally pause queries until the user is authenticated
  expectAuth: true,
  unsavedChangesWarning: false,
})
export default function RootLayout() {
  return (
    <StrictMode>
      <ConvexBetterAuthProvider client={convex} authClient={authClient}>
        <Slot />
      </ConvexBetterAuthProvider>
    </StrictMode>
  )
}
