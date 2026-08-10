import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "홍길동 | 프로필",
  description: "안녕하세요! 바이브 코딩을 배우고 있는 대학생 홍길동의 프로필입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
