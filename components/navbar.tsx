"use client";

import { useState } from "react";
import { poppins } from "@/lib/font";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import ShoppingCart from "./shopping-cart";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  return (
    <div>
      {/* Top banner above navbar */}
      <div className="bg-primary text-primary-foreground flex min-h-10 w-full items-center justify-center px-4 py-2 md:h-10 md:py-0">
        <div className="flex flex-col items-center gap-1 md:flex-row md:gap-0">
          <p className="text-center text-sm">
            FREE SHIPPING ON ALL FULL SUN PLANTS! FEB. 25-28.
          </p>
          <div className="flex gap-2 text-sm md:absolute md:right-30">
            <p>USD</p>
            <p className="font-bold">Support</p>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-background relative flex h-14 w-full items-center justify-between px-4 drop-shadow-sm md:px-30">
        {/* Logo */}
        <Link
          href="/"
          className={`flex items-center justify-center gap-1 ${poppins.className} text-xl transition-opacity hover:opacity-80 md:text-2xl`}
        >
          <p className="text-primary font-bold">Green</p>
          <p className="font-bold">Thumb</p>
        </Link>

        {/* Desktop Navigation Links - Hidden on mobile */}
        <div className="hidden grow items-center justify-center gap-20 md:flex">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/" className="hover:text-primary transition-colors">
            Products
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            About us
          </Link>
          <Link
            href="/contact"
            className="hover:text-primary transition-colors"
          >
            Contact us
          </Link>
        </div>

        {/* Right side - Search, Cart, and Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          {/* Search - Hidden on mobile */}
          <div className="hidden items-center gap-2 md:flex">
            <span className="text-muted-foreground">Search</span>
            <Search className="h-4 w-4" />
          </div>

          {/* Divider - Hidden on mobile */}
          <div className="hidden h-6 w-px bg-gray-300 md:block"></div>

          {/* Cart Button - Always visible */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{totalItems}</span>
          </button>

          {/* Mobile Menu Toggle - Only visible on mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-center p-2 md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="bg-background absolute top-full right-0 left-0 z-50 border-t border-gray-200 shadow-lg md:hidden">
            <div className="flex flex-col space-y-4 px-4 py-4">
              {/* Mobile Search */}
              <div className="flex items-center gap-2 border-b border-gray-200 pb-4">
                <Search className="text-muted-foreground h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="placeholder:text-muted-foreground flex-1 bg-transparent text-lg outline-none"
                />
              </div>

              {/* Navigation Links */}
              <Link
                href="/"
                className="hover:text-primary py-2 text-lg font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/"
                className="hover:text-primary py-2 text-lg font-medium transition-colors"
              >
                Products
              </Link>
              <Link
                href="#"
                className="hover:text-primary py-2 text-lg font-medium transition-colors"
              >
                About us
              </Link>
              <Link
                href="/contact"
                className="hover:text-primary py-2 text-lg font-medium transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Shopping Cart Sidebar */}
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
