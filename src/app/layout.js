import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import styles from "@/styles/Portfolio.module.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Ahmed Portfolio | Next.js Checkpoint",
    template: "%s | Ahmed Portfolio",
  },
  description:
    "A professional portfolio website built with Next.js for a bootcamp checkpoint.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full" suppressHydrationWarning>
        <div className={styles.ambientBackground} aria-hidden="true" />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
