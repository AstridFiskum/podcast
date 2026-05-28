import './globals.css'
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Mine favorittpodcaster',
  description: 'Et arkiv over mine favorittpodcaster fra NRK, Spotify og Podimo.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="nb" className={`${bricolage.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  )
}
