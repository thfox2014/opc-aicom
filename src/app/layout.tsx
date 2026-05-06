import type { Metadata } from "next/types";
import "./globals.css";

export const metadata: Metadata = {
  title: "AICom OPC 赋能中心",
  description: "面向超级个体的AI赋能协作平台",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
