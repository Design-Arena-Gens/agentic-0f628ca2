import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Sweet Home Story",
  description:
    "Animated vignette of a wise old man reflecting on vacations and home."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
