import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANOR — Болалар оромгоҳи | Интеллект ва ижод масканидаги мукаммал ёз",
  description:
    "Тошкентдан 60 км узоқликда, тоғлар бағридаги экологик тоза ва сўлим ҳудудда жойлашган «ANOR» болалар оромгоҳи. 7–14 ёш, 12 кунлик смена.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
