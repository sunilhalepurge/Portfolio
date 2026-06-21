import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SUNIL | AI/ML Engineer Portfolio",
  description: "AI/ML Engineer specializing in Deep Learning, Computer Vision and Generative AI — building production systems that deliver measurable impact.",
  metadataBase: new URL("https://portfolio.example.com"),
  openGraph: {
    title: "SUNIL | AI/ML Engineer Portfolio",
    description: "AI/ML Engineer specializing in Deep Learning, Computer Vision and Generative AI — building production systems that deliver measurable impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SUNIL | AI/ML Engineer Portfolio",
    description: "AI/ML Engineer specializing in Deep Learning, Computer Vision and Generative AI — building production systems that deliver measurable impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        {/* Prevent zoom issues on mobile while maintaining accessibility */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${inter.variable} font-sans antialiased text-[#f5f5f7] bg-[#121212]`}>
        {children}
      </body>
    </html>
  );
}
