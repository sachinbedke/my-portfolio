import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#08090d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sachinbedke.dev"),
  title: "Sachin Bedke | React Native & Full-Stack Developer",
  description:
    "Portfolio of Sachin Bedke, a React Native and Full-Stack Developer specializing in Expo, React.js, Next.js, TypeScript, Node.js, and MongoDB.",
  keywords: [
    "Sachin Bedke",
    "React Native Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "Expo Developer",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Mobile App Developer",
    "Frontend Architect",
  ],
  authors: [{ name: "Sachin Bedke", url: "https://github.com/sachinbedke" }],
  creator: "Sachin Bedke",
  openGraph: {
    title: "Sachin Bedke | React Native & Full-Stack Developer",
    description:
      "Explore mobile and full-stack applications built by Sachin Bedke using React Native, Expo, Next.js, TypeScript, and Node.js.",
    url: "https://sachinbedke.dev",
    siteName: "Sachin Bedke Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Bedke | React Native & Full-Stack Developer",
    description:
      "Explore mobile and full-stack applications built by Sachin Bedke using React Native, Expo, Next.js, TypeScript, and Node.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#08090d] text-[#f8fafc] antialiased">
        {children}
      </body>
    </html>
  );
}
