import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./personal.css";
import "./premium.css";
import { ServiceWorker } from "./ServiceWorker";
export const metadata: Metadata = { title: "دوا وجيه", description: "كل مواعيد دواك في مكان واحد", manifest: "/manifest.json", appleWebApp: { capable: true, statusBarStyle: "default", title: "دوا وجيه" }, icons: { icon: [{url:"/icon-32.png",sizes:"32x32",type:"image/png"}], apple: [{url:"/icon-180.png",sizes:"180x180",type:"image/png"}] } };
export const viewport: Viewport = { themeColor: "#101b2d", width: "device-width", initialScale: 1, maximumScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body><ServiceWorker/>{children}</body></html>; }

