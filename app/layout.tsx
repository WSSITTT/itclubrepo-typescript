import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Valentine's Day",
  description: "For Mr. and Ms. Kitty",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}