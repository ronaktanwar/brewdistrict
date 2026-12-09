import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brew District — Specialty Coffee House",
  description:
    "Small-batch roasts, slow mornings and late conversations. Brew District is a specialty coffee house crafting every cup with intent.",
};

export const viewport: Viewport = {
  themeColor: "#0e0a07",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="grain min-h-full overflow-x-hidden">{children}</body>
    </html>
  );
}
