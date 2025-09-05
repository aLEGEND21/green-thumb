"use client";

import { useEffect } from "react";
import { X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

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

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 z-50 flex h-full w-120 flex-col bg-white shadow-xl">
        {/* Header */}
        <div className="relative p-6">
          <h2 className="w-full text-center text-2xl font-bold">My Cart</h2>
          <button
            onClick={onClose}
            className="absolute top-5 right-5 rounded-full p-2 transition-colors hover:bg-gray-100"
          >
            <X className="text-muted-foreground h-6 w-6" />
          </button>
        </div>

        {/* Cart Items and Footer */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            {cartItems.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-muted-foreground text-lg">
                  Your cart is empty
                </p>
                <p className="text-muted-foreground mt-2 text-sm">
                  Add some plants to get started!
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="mb-6 last:mb-0">
                  <div className="flex gap-4">
                    {/* Left column - Image (2/5 width) */}
                    <div className="w-2/5">
                      <div className="relative h-32 w-full overflow-hidden rounded-md">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Right column - Details (3/5 width) */}
                    <div className="flex w-3/5 flex-col">
                      {/* Name and Price */}
                      <div className="flex items-start justify-between text-lg">
                        <h3 className="font-medium">{item.name}</h3>
                        <span className="font-semibold">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      {/* Size */}
                      <p className="mb-3 text-lg">
                        {item.size === "S"
                          ? "Small"
                          : item.size === "M"
                            ? "Medium"
                            : "Large"}
                      </p>

                      {/* Quantity and Trash */}
                      <div className="flex items-end justify-between">
                        <div className="flex flex-col">
                          <span className="text-muted-foreground mb-1 text-sm">
                            Quantity
                          </span>
                          <div className="border-foreground/60 inline-flex items-center rounded-md border">
                            <button
                              type="button"
                              className="px-2 py-1 text-sm leading-none"
                              onClick={() =>
                                handleUpdateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                            >
                              –
                            </button>
                            <div className="min-w-8 px-2 py-1 text-center text-sm select-none">
                              {item.quantity}
                            </div>
                            <button
                              type="button"
                              className="px-2 py-1 text-sm leading-none"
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
                          className="rounded-full p-2 transition-colors hover:bg-gray-100"
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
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
            <div className="p-6">
              {/* Divider */}
              <div className="mb-4 h-px w-full bg-black"></div>

              {/* Subtotal */}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-muted-foreground text-xl">Subtotal</span>
                <span className="text-xl font-bold">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Button className="h-18 w-full text-lg font-bold">
                CHECKOUT
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
