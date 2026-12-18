import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider, themeScript } from "@/components/Theme";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Forma Studio · AI furniture in 3D", template: "%s · Forma Studio" },
  description: "Design furniture in 3D just by describing it. Generate, edit, render and export production-ready models.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
