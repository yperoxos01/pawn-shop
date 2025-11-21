import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Numis Starter',
  description: 'MVP marketplace for collectible banknotes'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="mb-4">
            <h1 className="text-2xl font-bold text-white">Numis Starter</h1>
            <p className="text-white/70">Banknotes marketplace MVP</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
