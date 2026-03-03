import { NextResponse } from 'next/server'

export async function POST(req) {
  const { password } = await req.json()
  const correct = process.env.SITE_PASSWORD || 'memories2024'
  if (password === correct) {
    return NextResponse.json({ ok: true })
  }
  return NextResponse.json({ ok: false }, { status: 401 })
}
