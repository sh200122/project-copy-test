import type { Metadata } from "next";
import localFont from "next/font/local";
import { DM_Mono } from "next/font/google";
import "./globals.css";
import { SVGFilters } from "@/components/SVGFilters";
import { CartProvider } from "@/components/CartProvider";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { OG_PHOTO } from "@/lib/photos";

const display = localFont({
  src: "./fonts/ZCOOLQingKeHuangYou-Regular.ttf",
  display: "swap",
  variable: "--font-display",
  weight: "400",
});

const notoSansSC = localFont({
  src: [
    {
      path: "./fonts/NotoSansSC-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansSC-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansSC-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-noto-sans-sc",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-mono",
  weight: "500",
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    openGraph: {
      images: OG_PHOTO,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${display.variable} ${notoSansSC.variable} ${dmMono.variable} antialiased font-mono font-medium text-zinc-800`}
      >
        <CartProvider>
          <main>{children}</main>
          <SVGFilters />
        </CartProvider>
      </body>
    </html>
  );
}
