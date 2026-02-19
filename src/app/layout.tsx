import type { Metadata } from "next";
import "./global.css"; // Falls du die CSS Datei noch hast, sonst diese Zeile löschen

export const metadata: Metadata = {
  title: "Monitor Finder",
  description: "Finde den perfekten Monitor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>
        {children}
      </body>
    </html>
  );
}