"use client";

import { useState } from "react";
import { poppins } from "@/lib/font";
import { Search, ShoppingBag } from "lucide-react";
import ShoppingCart from "./shopping-cart";
import { useCart } from "@/lib/cart-context";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  return (
    <div>
      {/* Top banner above navbar */}
      <div className="bg-primary text-primary-foreground flex h-10 w-full items-center justify-center">
        <p className="text-center">
          FREE SHIPPING ON ALL FULL SUN PLANTS! FEB. 25-28.
        </p>
        <div className="absolute right-30 flex gap-2">
          <p>USD</p>
          <p className="font-bold">Support</p>
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-background flex h-14 w-full items-center justify-center px-30 drop-shadow-sm">
        <div
          className={`flex items-center justify-center gap-1 ${poppins.className} text-2xl`}
        >
          <p className="text-primary font-bold">Green</p>
          <p className="font-bold">Thumb</p>
        </div>
        <div className="flex grow items-center justify-center gap-20">
          <p>Home</p>
          <p>Products</p>
          <p>About us</p>
          <p>Contact us</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Search</span>
            <Search className="h-4 w-4" />
          </div>
          <div className="h-6 w-px bg-gray-300"></div>
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{totalItems}</span>
          </button>
        </div>
      </div>

      {/* Shopping Cart Sidebar */}
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
