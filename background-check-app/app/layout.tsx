import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Background Check System",
  description: "Comprehensive screening solution for new hires including credit reports and criminal history checks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
