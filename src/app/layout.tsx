import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Header } from "@/shared/components/header";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Suitmedia", template: "%s | Suitmedia" },
  description: "Ideas from Suitmedia, where all our great things begin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} antialiased`}>
      <body>
        <Header />
        <main className="pt-20 md:pt-25">{children}</main>
      </body>
    </html>
  );
}
