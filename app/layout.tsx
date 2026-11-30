
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "名字ガチャ｜全国の名字を集めよう",
  description:
    "日本全国の名字と出会い、カードを集める名字ガチャ。あなただけの名字コレクションを完成させよう。",
  applicationName: "名字ガチャ",
  appleWebApp: {
    capable: true,
    title: "名字ガチャ",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f8fc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
