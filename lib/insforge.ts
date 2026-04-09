import { createClient } from '@insforge/sdk'

const insforgeUrl = process.env.NEXT_PUBLIC_INSFORGE_URL || ''
const insforgeAnonKey = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY || ''

// Export a single insforge client instance for the entire app to handle backend MCP functions.
// Refer to InsForge docs for SDK Integration
export const insforge = createClient({
  baseUrl: insforgeUrl,
  anonKey: insforgeAnonKey
})
