import { NextResponse } from 'next/server'

let messagesStore = []

export async function GET() {
  return NextResponse.json({ messages: messagesStore })
}

export async function POST(req) {
  const adminPw = process.env.ADMIN_PASSWORD || 'admin2024'
  const { password, title, body, emoji } = await req.json()
  if (password !== adminPw) return NextResponse.json({ ok: false }, { status: 401 })

  const msg = {
    id: Date.now().toString(),
    title: title || '',
    body,
    emoji: emoji || '💕',
    createdAt: new Date().toISOString(),
  }
  messagesStore.unshift(msg)
  return NextResponse.json({ ok: true, msg })
}

export async function DELETE(req) {
  const adminPw = process.env.ADMIN_PASSWORD || 'admin2024'
  const { password, id } = await req.json()
  if (password !== adminPw) return NextResponse.json({ ok: false }, { status: 401 })
  messagesStore = messagesStore.filter(m => m.id !== id)
  return NextResponse.json({ ok: true })
}
