import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CCCode - AI技术服务平台 | AI工具安装 & API接口服务",
  description: "CCCode提供专业的AI工具安装服务（Claude Code、Codex、OpenClaw）和API开放平台接口，助力开发者高效使用AI能力",
  keywords: ["CCCode", "AI平台", "AI工具安装", "API接口", "Claude Code", "Codex", "OpenClaw", "AI编程", "AI服务"],
  authors: [{ name: "CCCode" }],
  creator: "CCCode",
  publisher: "CCCode",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.cccode.com.cn"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CCCode - AI技术服务平台",
    description: "专业的AI工具安装服务与API开放平台，助力开发者高效使用AI能力",
    url: "https://www.cccode.com.cn",
    siteName: "CCCode",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CCCode - AI技术服务平台",
    description: "专业的AI工具安装服务与API开放平台",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
