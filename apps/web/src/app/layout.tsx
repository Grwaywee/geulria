import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geulria — 캔버스 위에 펼치고, 링으로 엮다",
  description:
    "모든 페이지를 캔버스에 펼쳐놓고, 맥락 링으로 묶어 문서의 구조를 시각적으로 설계하는 문서 서비스",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-sans">{children}</body>
    </html>
  );
}
