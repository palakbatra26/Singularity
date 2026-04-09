let insforge;
try {
  const { createClient } = require('@insforge/sdk');
  require('dotenv').config();

  const insforgeUrl = process.env.INSFORGE_URL;
  const insforgeKey = process.env.INSFORGE_KEY;

  if (!insforgeUrl || !insforgeKey) {
    console.warn("⚠️ Insforge configuration missing. Using mock client.");
    insforge = { auth: {}, database: {} };
  } else {
    insforge = createClient({
      baseUrl: insforgeUrl,
      anonKey: insforgeKey 
    });
  }
} catch (error) {
  console.error("❌ Failed to initialize Insforge SDK:", error.message);
  console.warn("⚠️ Falling back to mock client to allow server to start.");
  insforge = { 
    auth: { signUp: async () => ({ error: { message: "Auth unavailable" } }), signInWithPassword: async () => ({ error: { message: "Auth unavailable" } }) },
    database: { from: () => ({ insert: async () => ({ error: { message: "DB unavailable" } }), select: async () => ({ error: { message: "DB unavailable" } }) }) }
  };
}

module.exports = insforge;
