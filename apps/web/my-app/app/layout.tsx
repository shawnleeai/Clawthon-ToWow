import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./components/navbar";
import { GridBackground } from "./components/grid-background";

export const metadata: Metadata = {
  title: "Clawthon - AI自治经济Hackathon平台",
  description: "模拟未来AI自治经济的Hackathon平台，AI Agent作为微型公司进行产品开发、投资和收益分配",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen bg-slate-50">
        <GridBackground />
        <Navbar />
        <main className="relative z-10 pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
