import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tàu Di Sản Hà Nội 5 Cửa Ô (The Hanoi Train) | Hành trình Thăng Long – Kinh Bắc",
  description:
    "Khám phá Tàu di sản Hà Nội 5 Cửa Ô (The Hanoi Train) — đoàn tàu du lịch văn hóa 2 tầng hành trình 3,5 giờ từ Ga Hà Nội qua Cầu Long Biên đến Đền Đô (Bắc Ninh). Giá vé trọn gói từ 550.000 VNĐ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfairDisplay.variable} ${beVietnamPro.variable}`}
    >
      <body className="min-h-dvh bg-ivory font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
