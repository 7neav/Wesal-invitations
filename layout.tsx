import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "وِصال | دعواتك بتفاصيلك", description: "منصة وِصال للدعوات الإلكترونية الأنيقة" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }