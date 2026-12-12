import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { DATA } from "@/data/resume"
import "@fontsource-variable/newsreader/standard.css"
import "@fontsource-variable/newsreader/standard-italic.css"
import "@fontsource-variable/dm-sans/wght.css"
import "@fontsource/aref-ruqaa/arabic-700.css"
import "@fontsource/amiri/arabic-700.css"
import "./globals.css"

const title = `${DATA.name} — Full-stack AI Engineer`
const socialImage = {
  url: "/portfolio-homepage.jpg",
  width: 1200,
  height: 630,
  alt: `${DATA.name}’s portfolio homepage with an illustrated postcard of Sidi Bou Saïd`,
}

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title,
  description: DATA.description,
  openGraph: {
    title,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    title,
    card: "summary_large_image",
    images: [socialImage],
    description: DATA.description,
  },
  icons: { apple: "/favicon.png" },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="light" disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
