import LayoutClient from '@/components/LayoutClient'
import './globals.css'

export const metadata = {
  title: 'Schoolar - Collaborative Education Platform',
  description: 'A dark-mode collaborative education platform'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-white">
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}

