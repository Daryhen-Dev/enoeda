import type { Metadata } from "next";
import { Archivo_Narrow, Bebas_Neue, Geist, Geist_Mono, Shojumaru } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next"
import { APPLICATION_METADATA_MESSAGES, USER_LOCALE } from "@/lib/localization/es-ec";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const shojumaru = Shojumaru({
  variable: "--font-shojumaru",
  subsets: ["latin"],
  weight: "400",
});

const OG_DEFAULT_IMAGE = {
  url: "/media/og-enoeda-logo.jpg",
  width: 1200,
  height: 630,
  alt: "ENOEDA Dojo — Cuerpo, Mente y Espíritu",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.enoedadojo.com"),
  title: APPLICATION_METADATA_MESSAGES.TITLE,
  description: APPLICATION_METADATA_MESSAGES.DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "ENOEDA Dojo",
    images: [OG_DEFAULT_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_DEFAULT_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={USER_LOCALE}
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${archivoNarrow.variable} ${shojumaru.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <Toaster />
      </body>
    </html>
  );
}
