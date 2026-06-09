import './globals.css'

export const metadata = {
  title: 'Miami Whitewater Golf League',
  description: 'League scoring, standings, and weekly golf matchups.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
