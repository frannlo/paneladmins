import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
export const metadata: Metadata = { title: 'PidoHora | Panel', description: 'Panel de gestión para complejos deportivos.' }
export const viewport: Viewport = { colorScheme: 'light dark', themeColor: '#f4f6fa' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR" className="bg-background" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.classList.toggle('dark',localStorage.getItem('pidohora-theme')==='dark')}catch(e){}" }} /></head><body className={`${inter.variable} font-sans antialiased`}>{children}</body></html>
}
