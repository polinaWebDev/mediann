import type { Metadata } from 'next'
import './globals.css'
import Provider from '@/shared/providers/query-provider'
import { ThemeProvider } from '@/shared/providers/theme-provider'
import { ModeToggle } from '@/widgets/ModeToggle.tsx'

export const metadata: Metadata = {
  title: 'mediann',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning>
      <body>
        <Provider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <ModeToggle />
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  )
}
