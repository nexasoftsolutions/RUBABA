import { createInterface } from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { createClient } from '@supabase/supabase-js'

const { argv, env } = globalThis.process
const userId = argv[2]
const supabaseUrl = env.SUPABASE_URL
const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

if (!supabaseUrl || !serviceRoleKey || !uuidPattern.test(userId || '')) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then pass the Auth user UUID.')
  console.error('Usage: node .\\scripts\\grantAdminRole.mjs <USER_UUID>')
  globalThis.process.exitCode = 1
} else {
  let projectHost

  try {
    projectHost = new URL(supabaseUrl).host
  } catch {
    console.error('SUPABASE_URL is not a valid URL.')
    globalThis.process.exitCode = 1
  }

  if (projectHost) {
    const prompt = createInterface({ input: stdin, output: stdout })
    const confirmation = await prompt.question(
      `Set admin role for ${userId} in ${projectHost}? Type GRANT ADMIN to continue: `,
    )
    prompt.close()

    if (confirmation !== 'GRANT ADMIN') {
      console.log('Cancelled; no account was changed.')
    } else {
      const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })

      const { data: userData, error: lookupError } =
        await supabaseAdmin.auth.admin.getUserById(userId)

      if (lookupError) {
        console.error(`Could not find the Auth user: ${lookupError.message}`)
        globalThis.process.exitCode = 1
      } else {
        const user = userData.user
        const { error: updateError } =
          await supabaseAdmin.auth.admin.updateUserById(userId, {
            app_metadata: {
              ...user.app_metadata,
              role: 'admin',
            },
          })

        if (updateError) {
          console.error(`Could not grant the admin role: ${updateError.message}`)
          globalThis.process.exitCode = 1
        } else {
          console.log(`Admin role granted to Auth user ${userId}. Sign out and sign in again.`)
        }
      }
    }
  }
}
