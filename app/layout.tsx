import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata: Metadata = {
  title: "ANOR — Болалар оромгоҳи | Children's Health Camp",
  description:
    "ANOR children's health camp — 60 km from Tashkent, ages 7-14, 12-day sessions. Детский лагерь ANOR. Болалар оромгоҳи.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
