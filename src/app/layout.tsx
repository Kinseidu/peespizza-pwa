import type { Metadata, Viewport } from "next"
import "./globals.css"
import { CartProvider } from "@/context/CartContext"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import PwaRegister from "@/components/PwaRegister"
import MainContent from "@/components/MainContent"

export const metadata: Metadata = {
  title: "Pees Pizza - Ghana's Tastiest Slice",
  description:
    "Freshly baked pizza in Teberebie & Brahabebom, Ghana. Dine-in, takeout, and delivery available.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pees Pizza",
  },
  icons: {
    apple: "/icons/icon-192.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#ea580c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-orange-50 font-sans antialiased">
        <CartProvider>
          <Header />
          <MainContent>{children}</MainContent>
          <Footer />
          <PwaRegister />
        </CartProvider>
      </body>
    </html>
  )
}
