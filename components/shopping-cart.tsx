"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { toast } from "sonner";

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShoppingCart({ isOpen, onClose }: ShoppingCartProps) {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } =
    useCart();

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = () => {
    // Show success toast
    toast.success("Checkout successful!", {
      description: "Your order has been placed and will be processed shortly.",
      duration: 5000,
    });

    // Close the cart after successful checkout
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-full w-full flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out md:w-120 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="relative p-4 md:p-6">
          <h2 className="w-full text-center text-xl font-bold md:text-2xl">
            My Cart
          </h2>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 rounded-full p-2 transition-colors hover:bg-gray-100 md:top-5 md:right-5"
          >
            <X className="text-muted-foreground h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>

        {/* Cart Items and Footer */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6">
            {cartItems.length === 0 ? (
              <div className="py-6 text-center md:py-8">
                <p className="text-muted-foreground text-base md:text-lg">
                  Your cart is empty
                </p>
                <p className="text-muted-foreground mt-2 text-sm">
                  Add some plants to get started!
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="mb-4 last:mb-0 md:mb-6"
                >
                  <div className="flex gap-3 md:gap-4">
                    {/* Left column - Image (2/5 width) */}
                    <div className="w-2/5">
                      <div className="relative h-24 w-full overflow-hidden rounded-md md:h-32">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={128}
                          height={96}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Right column - Details (3/5 width) */}
                    <div className="flex w-3/5 flex-col">
                      {/* Name and Price */}
                      <div className="flex items-start justify-between text-base md:text-lg">
                        <h3 className="text-sm font-medium md:text-base">
                          {item.name}
                        </h3>
                        <span className="text-sm font-semibold md:text-base">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      {/* Size */}
                      <p className="mb-2 text-sm md:mb-3 md:text-lg">
                        {item.size === "S"
                          ? "Small"
                          : item.size === "M"
                            ? "Medium"
                            : "Large"}
                      </p>

                      {/* Quantity and Trash */}
                      <div className="flex items-end justify-between">
                        <div className="flex flex-col">
                          <span className="text-muted-foreground mb-1 text-xs md:text-sm">
                            Quantity
                          </span>
                          <div className="border-foreground/60 inline-flex items-center rounded-md border">
                            <button
                              type="button"
                              className="px-1.5 py-1 text-xs leading-none md:px-2 md:text-sm"
                              onClick={() =>
                                handleUpdateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                            >
                              –
                            </button>
                            <div className="min-w-6 px-1.5 py-1 text-center text-xs select-none md:min-w-8 md:px-2 md:text-sm">
                              {item.quantity}
                            </div>
                            <button
                              type="button"
                              className="px-1.5 py-1 text-xs leading-none md:px-2 md:text-sm"
                              onClick={() =>
                                handleUpdateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="rounded-full p-1.5 transition-colors hover:bg-gray-100 md:p-2"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-gray-500 md:h-4 md:w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-4 md:p-6">
              {/* Divider */}
              <div className="mb-3 h-px w-full bg-black md:mb-4"></div>

              {/* Subtotal */}
              <div className="mb-3 flex items-center justify-between md:mb-4">
                <span className="text-muted-foreground text-lg md:text-xl">
                  Subtotal
                </span>
                <span className="text-lg font-bold md:text-xl">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Button
                onClick={handleCheckout}
                className="h-14 w-full text-base font-bold md:h-18 md:text-lg"
              >
                CHECKOUT
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
