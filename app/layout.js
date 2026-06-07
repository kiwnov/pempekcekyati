import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Pempek Cek Yati | Cita Rasa Asli Palembang",
  description:
    "Pempek Cek Yati — pempek khas Palembang dengan resep turun temurun sejak 2018. Nikmati pempek kapal selam, lenjer, tekwan, dan menu otentik lainnya.",
  keywords: "pempek, palembang, cek yati, kuliner, makanan khas, kapal selam, tekwan",
  openGraph: {
    title: "Pempek Cek Yati | Cita Rasa Asli Palembang",
    description: "Pempek khas Palembang dengan resep turun temurun sejak 2018.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
