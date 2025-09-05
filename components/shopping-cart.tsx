"use client";

import { useState, useEffect } from "react";
import { X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartItem {
  id: number;
  name: string;
  price: number;
  size: "S" | "M" | "L";
  quantity: number;
  image: string;
}

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

// Sample cart items from species-list.json
const sampleCartItems: CartItem[] = [
  {
    id: 1,
    name: "European Silver Fir",
    price: 29.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/1_abies_alba/thumbnail/1536px-Abies_alba_SkalitC3A9.jpg",
  },
  {
    id: 2,
    name: "Pyramidalis Silver Fir",
    price: 34.99,
    size: "S",
    quantity: 2,
    image:
      "https://perenual.com/storage/species_image/2_abies_alba_pyramidalis/thumbnail/49255769768_df55596553_b.jpg",
  },
  {
    id: 4,
    name: "Candicans White Fir",
    price: 39.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/4_abies_concolor_candicans/thumbnail/49283844888_332c9e46f2_b.jpg",
  },
  {
    id: 5,
    name: "Fraser Fir",
    price: 44.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/5_abies_fraseri/thumbnail/49255769768_df55596553_b.jpg",
  },
  {
    id: 6,
    name: "Noble Fir",
    price: 49.99,
    size: "S",
    quantity: 2,
    image:
      "https://perenual.com/storage/species_image/6_abies_procera/thumbnail/49255769768_df55596553_b.jpg",
  },
  {
    id: 7,
    name: "Balsam Fir",
    price: 35.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/7_abies_balsamea/thumbnail/49255769768_df55596553_b.jpg",
  },
  {
    id: 8,
    name: "Douglas Fir",
    price: 42.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/8_pseudotsuga_menziesii/thumbnail/49255769768_df55596553_b.jpg",
  },
  {
    id: 9,
    name: "Norway Spruce",
    price: 38.99,
    size: "S",
    quantity: 1,
    image:
      "https://perenual.com/storage/species_image/9_picea_abies/thumbnail/49255769768_df55596553_b.jpg",
  },
];

export default function ShoppingCart({ isOpen, onClose }: ShoppingCartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(sampleCartItems);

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

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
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
            {cartItems.map((item) => (
              <div key={item.id} className="mb-6 last:mb-0">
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
                      <span className="font-semibold">$350</span>
                    </div>

                    {/* Size */}
                    <p className="mb-3 text-lg">Small</p>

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
                              updateQuantity(item.id, item.quantity - 1)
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
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-full p-2 transition-colors hover:bg-gray-100"
                      >
                        <Trash2 className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-6">
            {/* Divider */}
            <div className="mb-4 h-px w-full bg-black"></div>

            {/* Subtotal */}
            <div className="mb-4 flex items-center justify-between">
              <span className="text-muted-foreground text-xl">Subtotal</span>
              <span className="text-xl font-bold">
                ${calculateSubtotal().toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <Button className="h-18 w-full text-lg font-bold">CHECKOUT</Button>
          </div>
        </div>
      </div>
    </>
  );
}
