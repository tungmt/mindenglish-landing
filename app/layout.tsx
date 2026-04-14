import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "MindEnglish - Học Tiếng Anh Online Hiệu Quả",
  description: "Nền tảng học tiếng Anh online hàng đầu Việt Nam. Phương pháp học hiệu quả, cộng đồng năng động, giúp bạn tiến bộ mỗi ngày.",
  keywords: "học tiếng anh, tiếng anh online, IELTS, luyện thi IELTS, MindEnglish",
  authors: [{ name: "MindEnglish" }],
  openGraph: {
    title: "MindEnglish - Học Tiếng Anh Online Hiệu Quả",
    description: "Nền tảng học tiếng Anh online hàng đầu Việt Nam",
    url: "https://mindenglish.vn",
    siteName: "MindEnglish",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
