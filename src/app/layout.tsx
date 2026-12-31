import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "QRExpress | Códigos QR dinámicos para negocios de Bolivia", template: "%s | QRExpress" },
  description:
    "Crea códigos QR que puedes cambiar sin volver a imprimir, mide cuántas personas los escanean y ordénalos por campañas. Hecho en Santa Cruz de la Sierra.",
  icons: { icon: "/icon" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        {children}
        <Toaster position="bottom-center" theme="dark" richColors />
      </body>
    </html>
  );
}
