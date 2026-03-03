import './globals.css'

export const metadata = {
  title: '💕 For You',
  description: 'A special place made just for you',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
