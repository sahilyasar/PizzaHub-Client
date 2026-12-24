import { DM_Sans, Geist_Mono } from "next/font/google"

import Footer from "@/components/home/footer"
import Navbar from "@/components/home/navbar"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"

import "./globals.css"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${fontMono.variable} antialiased`}
    >
      <body className={`${dmSans.className} bg-[#fff8ee] text-[#261c18]`}>
        <ThemeProvider>
          <Toaster />
          <Navbar />
          <main className="mx-auto max-w-[1440px] space-y-6 px-5 py-5 md:space-y-7 md:px-8 md:py-8 lg:space-y-9 lg:px-[min(5.55vw,80px)] lg:py-[min(5.55vw,80px)]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
