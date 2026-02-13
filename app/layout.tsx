import type { Metadata } from "next";
import "./globals.css";
import Live2DLoader from "@/components/Live2DLoader";

export const metadata: Metadata = {
  title: "Live2D Demo",
  description: "Centered Live2D Showcase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Live2DLoader />
      </body>
    </html>
  );
}