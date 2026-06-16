import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUNA ACTIVE — Move With Intention",
  description:
    "Eight collections. Eight states of being. Premium athleisure built around movement, motion, and meaning.",
  openGraph: {
    title: "LUNA ACTIVE",
    description: "Move With Intention.",
    siteName: "LUNA ACTIVE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
