import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeonStage Karaoke",
  description: "Sistema de cola de karaoke en tiempo real para DJ, TV de escenario y clientes móviles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@600;700&family=Instrument+Sans:wght@400;500;600;700&family=Source+Code+Pro:wght@600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-surface text-dark-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
