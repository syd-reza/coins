import type { Metadata } from "next";
import Navbar from "@/conponents/Navbar";
import Footer from "@/conponents/Footer";
import ReactQueryProvider from './providers'
import "./globals.css";


export const metadata: Metadata = {
  title: "Coins",
  description: "first ui project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
      <ReactQueryProvider>
        <Navbar/>
        {children}
        <Footer/>
      </ReactQueryProvider>
        
      </body>
    </html>
  );
}
