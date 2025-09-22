import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Service Dashboard",
  description: "The Cloud-Society Community Page",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body className="bg-custom-background text-white ${inter.className} overflow-x-hidden" >
        <main className="flex min-h-screen flex-col items-center p-7">
          <div className="w-full h-16"></div>
          {children}
        </main>
      </body>
    </html>
  );
}
