import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { openSans } from "@/lib/font";
import { CartProvider } from "@/lib/cart-context";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Green Thumb - Premium Plants & Gardening",
  description: "Discover beautiful plants and expert gardening advice",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.className} antialiased`}>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
