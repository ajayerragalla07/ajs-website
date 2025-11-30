import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/global.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AJS Overseas Education Consultancy — Study Abroad Experts",
  description: "Guiding students to top universities across the world. Expert study abroad consultancy for USA, UK, Canada, Australia. Visa assistance, test preparation, and immigration guidance.",
  keywords: ["study abroad", "overseas education", "international education", "visa assistance", "university admission", "study in USA", "study in UK", "study in Canada", "study in Australia", "education consultancy", "immigration guidance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
