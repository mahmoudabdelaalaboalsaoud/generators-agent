import { createClient } from '@supabase/supabase-js'
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const ADMINS = (process.env.ADMIN_EMAILS || 'mahmoudabdelaalaboalsaoud@gmail.com').toLowerCase().split(',').map(s => s.trim())

export async function GET(req) {
  const token = (req.headers.get('authorization') || '').replace('Bearer ', '')
  const { data } = await db.auth.getUser(token)
  const user = data?.user
  if (!user) return Response.json({ error: 'no session' }, { status: 401 })
  let { data: p } = await db.from('profiles').select('role,banned').eq('id', user.id).maybeSingle()
  const want = ADMINS.includes((user.email || '').toLowerCase()) && !!user.email_confirmed_at
  if (want && p?.role !== 'admin') {
    await db.from('profiles').upsert({ id: user.id, email: user.email, role: 'admin' })
    p = { ...p, role: 'admin' }
  }
  return Response.json({ admin: p?.role === 'admin', role: p?.role || 'user', project: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host.split('.')[0] })
}
