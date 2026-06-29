import type { Metadata } from "next"
import { Playfair_Display, Noto_Serif_Devanagari } from "next/font/google"
import "./globals.css"
import { weddingData } from "@/lib/wedding-data"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const marathi = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-marathi",
  display: "swap",
})

export const metadata: Metadata = {
  title: `${weddingData.groom.name} & ${weddingData.bride.name} — Wedding Invitation | लग्नाचे आमंत्रण`,
  description: `${weddingData.groom.marathi} आणि ${weddingData.bride.marathi} यांच्या शुभविवाहास सादर निमंत्रण | You are cordially invited to the wedding of ${weddingData.groom.name} & ${weddingData.bride.name}`,
  openGraph: {
    title: `${weddingData.groom.name} & ${weddingData.bride.name} — Wedding Invitation`,
    description: "शुभविवाहास सादर निमंत्रण | You are cordially invited!",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mr" className={`${playfair.variable} ${marathi.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
