import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "2026 채용 연간 캘린더 | 커리어개발팀",
  description: "커리어개발팀 내부용 채용시장 전략 캘린더",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      <body className={`${geist.className} antialiased`}>{children}</body>
    </html>
  );
}
