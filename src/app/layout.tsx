import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Grand Theft Auto: Kartuzy", description: "Otwarty świat inspirowany Kartuzami." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pl"><body>{children}</body></html>; }
