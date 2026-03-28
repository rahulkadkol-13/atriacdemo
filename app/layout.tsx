import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATRIAC",
  description: "ATRIAC - The official AI club of Atria Institute of Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="en"><body>{children}</body></html>;
}
