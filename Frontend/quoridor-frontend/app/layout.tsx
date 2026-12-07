import { Inter } from "next/font/google";
import Header from "@/components/home/Header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen bg-[#0B0E13] text-[#F3F6F4]">
        <Header />
        {children}
      </body>
    </html>
  );
}