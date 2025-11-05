import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "스타벅스 리워드 - 매일의 커피가 특별한 선물로",
  description:
    "스타벅스 리워드로 시작하세요. 좋아하는 음료를 마실 때마다 별을 모으고, 특별한 혜택으로 돌려받는 즐거움.",
  keywords: "스타벅스, 스타벅스 리워드, 커피, 무료 음료, 혜택, 적립",
  openGraph: {
    title: "스타벅스 리워드 - 매일의 커피가 특별한 선물로",
    description:
      "좋아하는 음료를 마실 때마다 별을 모으고, 특별한 혜택으로 돌려받는 즐거움",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
