import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "United Social Services Inc. (USS) | $4M Campus Campaign",
  description: "United Social Services Inc. (USS) connects housing, essential services and opportunity across multiple communities. Serve people today. Build for tomorrow.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/uss-logo.svg",
    shortcut: "/uss-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
