import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruokatarjoukset",
  description: "Suomalaisten ruokakauppojen tarjoukset yhdell\u00E4 sivulla.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi">
      <body>{children}</body>
    </html>
  );
}