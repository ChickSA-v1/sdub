import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سدو بوتيك | SDU Boutique",
  description:
    "نصنع تجارب ضيافة تعكس أصالة المملكة العربية السعودية",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-zain">{children}</body>
    </html>
  );
}
