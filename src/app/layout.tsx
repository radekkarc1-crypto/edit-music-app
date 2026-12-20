import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grand Theft Kartuzy",
  description: "Otwarty świat inspirowany Kartuzami i okolicą. Wczesny prototyp gry 3D.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
