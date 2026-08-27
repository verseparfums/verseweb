import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const heading = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://verseparfums.com"),
  title: {
    default: "VERSÉ | La esencia de tu presencia",
    template: "%s | VERSÉ",
  },
  description:
    "Perfumeria original premium en Colombia. Explora el catalogo VERSÉ y solicita tu pedido por WhatsApp.",
  openGraph: {
    title: "VERSÉ",
    description: "Perfumeria original premium en Colombia.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full font-body text-[#191313]">{children}</body>
    </html>
  );
}
