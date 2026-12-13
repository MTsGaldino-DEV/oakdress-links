import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Jost } from "next/font/google";
import { IconSprite } from "@/components/icons";
import "./globals.css";

// Instrument Sans é a fonte do site da loja; Jost (fina e geométrica) conversa com o "OAK" do logo.
const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });
const display = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.oakdress.com.br"),
  title: "Oak Dress · Moda feminina",
  description: "Moda feminina em Governador Valadares/MG. Compre pelo site ou fale com uma consultora pelo WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#f6f0e7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable}`}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
