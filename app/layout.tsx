import type { Metadata } from "next";
import "./globals.css";
import "./family.css";
import "@/web/shell.css";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Drape Image",
  description:
    "Documentation and demo for the Drape Image component library. Created by Poyraz Avsever. This project is open-source and available on GitHub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
