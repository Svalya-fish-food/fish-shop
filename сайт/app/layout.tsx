
import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "AquaFish — Магазин рибок",
  description: "Каталог акваріумних рибок з кошиком та адмінкою",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
