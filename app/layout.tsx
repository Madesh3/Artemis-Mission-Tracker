import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Artemis II Mission Tracker",
  description: "Live telemetry and trajectory visualization for the Artemis II mission.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable} antialiased dark`}
      style={{ backgroundColor: "#03010A" }}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: "#03010A", color: "#FFFFFF" }}
      >
        {children}
      </body>
    </html>
  );
}
