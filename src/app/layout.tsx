import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zakario Lesrahmanto — Lead Mobile Developer",
  description:
    "Portfolio of Zakario Lesrahmanto, Lead Mobile Developer specializing in Flutter with 10+ years of experience in mobile and enterprise software.",
  openGraph: {
    title: "Zakario Lesrahmanto — Lead Mobile Developer",
    description:
      "Flutter Lead Developer with 200k+ app downloads. Building innovative mobile apps for millions of users.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#0a0a0a] text-gray-100 antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
