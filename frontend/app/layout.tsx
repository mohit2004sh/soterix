
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soterix Medical",
  description: "Advanced neuromodulation and integrated brain monitoring technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header/>
          <main className="pt-15">
            {children}
          </main>
        <Footer />
      </body>
    </html>
  );
}

