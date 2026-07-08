import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ScrollTriggerProvider } from "@/components/shared/ScrollTriggerProvider";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mokshbuddhadev.vercel.app"),
  title: "Moksh Buddhadev — AI/ML Engineer",
  description:
    "B.Tech CSE student building production AI systems — RAG pipelines, LLM evaluation, NL-to-SQL. Graduating 2027. Open to ML/GenAI internships.",
  openGraph: {
    title: "Moksh Buddhadev — AI/ML Engineer",
    description: "Building AI that earns its keep.",
    images: ["/og-image.png"],
    url: "https://mokshbuddhadev.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <ScrollTriggerProvider>{children}</ScrollTriggerProvider>
      </body>
    </html>
  );
}
