import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import localFont from "next/font/local"

import { Providers } from "@/components/providers"
import { siteConfig } from "@/lib/site-config"
import "@/components/arc/foundation.css"
import "./globals.css"

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    images: [siteConfig.image],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [siteConfig.image],
    title: siteConfig.title,
    description: siteConfig.description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-arc-density="comfortable"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${inter.variable}`}
    >
      <body id="top">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
