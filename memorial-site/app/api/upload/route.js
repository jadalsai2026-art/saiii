import { NextResponse } from 'next/server'
import { createHash } from 'crypto'

export async function POST(req) {
  try {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME
    const apiKey = process.env.CLOUDINARY_API_KEY
    const apiSecret = process.env.CLOUDINARY_API_SECRET

    const formData = await req.formData()
    const files = formData.getAll('files')
    const uploaded = []

    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const base64 = `data:${file.type};base64,${buffer.toString('base64')}`

      const timestamp = Math.floor(Date.now() / 1000)
      const folder = 'memorial'
      const strToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`
      const signature = createHash('sha1').update(strToSign).digest('hex')

      const fd = new FormData()
      fd.append('file', base64)
      fd.append('api_key', apiKey)
      fd.append('timestamp', timestamp)
      fd.append('signature', signature)
      fd.append('folder', folder)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST', body: fd,
      })
      const data = await res.json()
      if (data.secure_url) {
        uploaded.push({ publicId: data.public_id, url: data.secure_url, caption: '', createdAt: data.created_at })
      }
    }
    return NextResponse.json({ photos: uploaded })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
