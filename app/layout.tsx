import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { CartProvider } from "@/lib/cart-context";
import { openSans } from "@/lib/font";
import type { Metadata } from "next";
import { Toaster } from "sonner";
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
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
