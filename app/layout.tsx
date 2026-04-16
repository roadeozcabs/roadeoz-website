import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roadeoz Car Rentals — Pan-India Car Rental Service',
  description: 'Book verified drivers for outstation, local, airport, one-way & sharing trips across India. Transparent pricing, live GPS tracking, female safety guaranteed.',
  keywords: 'car rental india, outstation cab, delhi car rental, roadeoz, book cab, verified drivers',
  openGraph: {
    title: 'Roadeoz Car Rentals',
    description: 'Pan-India car rental — verified drivers, transparent pricing, safety guaranteed.',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  )
}