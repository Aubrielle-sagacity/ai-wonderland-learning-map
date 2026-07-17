import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI奇境学习地图",
  description: "一场有元素伙伴陪伴的六个月 AI 学习冒险。",
};

export const dynamic = "force-static";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
