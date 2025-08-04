import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/utils/AuthProvider";

export const metadata: Metadata = {
  title: "Sample login project",
  description: "it's a sample login project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazir-font@v30.1.0/dist/font-face.css"
        />
      </head>
      <body style={{ fontFamily: "'Vazir', sans-serif" }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}