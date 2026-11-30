import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CanvasLayer } from "@/components/canvas/CanvasLayer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asif Wani | 3D Portfolio",
  description:
    "Frontend developer building fast, accessible and visually polished web experiences.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#07080d",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CanvasLayer />
        {children}
      </body>
    </html>
  );
}
