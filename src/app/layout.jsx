import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Hamza Awais — Graphic Designer",
  description:
    "Graphic Designer @ CAIPSD. Logos, branding, posters, and social media designs that turn simple ideas into visual statements.",
  keywords: [
    "Graphic Designer",
    "Branding",
    "Logo Design",
    "Poster Design",
    "Muhammad Hamza Awais",
    "Portfolio",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>

      <body
        suppressHydrationWarning
        className="bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-100">
        {children}
      </body>
    </html>
  );
}
