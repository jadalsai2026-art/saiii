import { NextResponse } from 'next/server'

// We store photos as JSON in an environment variable-backed simple store.
// For Vercel: use Vercel KV or store base64 data in a simple JSON blob store.
// This implementation uses a global in-memory store (persists per serverless instance)
// For production persistence, connect to Vercel KV or a database.

let photosStore = []

export async function GET() {
  return NextResponse.json({ photos: photosStore })
}

export async function POST(req) {
  const adminPw = process.env.ADMIN_PASSWORD || 'admin2024'
  const { password, url, caption } = await req.json()
  if (password !== adminPw) return NextResponse.json({ ok: false }, { status: 401 })

  const photo = {
    id: Date.now().toString(),
    url,
    caption: caption || '',
    createdAt: new Date().toISOString(),
  }
  photosStore.unshift(photo)
  return NextResponse.json({ ok: true, photo })
}

export async function DELETE(req) {
  const adminPw = process.env.ADMIN_PASSWORD || 'admin2024'
  const { password, id } = await req.json()
  if (password !== adminPw) return NextResponse.json({ ok: false }, { status: 401 })
  photosStore = photosStore.filter(p => p.id !== id)
  return NextResponse.json({ ok: true })
}
