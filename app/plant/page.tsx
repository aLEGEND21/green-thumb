"use client";

import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type {
  DetailPlant,
  WateringGuideResponse,
  ListPlant,
} from "@/types/plant";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PlantPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { addToCart, isInCart } = useCart();

  const [plant, setPlant] = useState<DetailPlant | null>(null);
  const [wateringGuide, setWateringGuide] =
    useState<WateringGuideResponse | null>(null);
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L">("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedCareItem, setSelectedCareItem] = useState<string>("watering");
  const [recommendedPlants, setRecommendedPlants] = useState<ListPlant[]>([]);

  // TEMP: Load the plant data from species-details.json. This is a temporary solution to get the plant data.
  useEffect(() => {
    const loadPlant = async () => {
      const response = await fetch("/species-details.json");
      const data = await response.json();
      setPlant(data ?? null);
    };
    loadPlant();
  }, [id]);

  // Load watering guide data
  useEffect(() => {
    const loadWateringGuide = async () => {
      const response = await fetch("/species-guide-watering.json");
      const data = await response.json();
      setWateringGuide(data ?? null);
    };
    loadWateringGuide();
  }, []);

  // Load recommended plants
  useEffect(() => {
    const loadRecommendedPlants = async () => {
      const response = await fetch("/species-list.json");
      const data = await response.json();
      // Get first 4 plants for recommendations
      setRecommendedPlants(data.data.slice(0, 4));
    };
    loadRecommendedPlants();
  }, []);

  const handleAddToCart = () => {
    if (!plant) return;

    // Add multiple items based on quantity
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: plant.id,
        name: plant.common_name,
        price: getSizePrice(selectedSize),
        size: selectedSize,
        image:
          plant.default_image?.medium_url ||
          plant.default_image?.small_url ||
          "",
      });
    }
  };

  const getSizePrice = (size: "S" | "M" | "L") => {
    const basePrice = 350;
    switch (size) {
      case "S":
        return basePrice;
      case "M":
        return basePrice + 50;
      case "L":
        return basePrice + 100;
      default:
        return basePrice;
    }
  };

  return (
    <div>
      <PageHeader title="Plant" description={plant?.common_name ?? ""} />
      <div className="container mx-auto px-8 pt-4">
        <Link href="/" className="text-muted-foreground text-2xl">
          {"<"} Back to Search
        </Link>
        <div className="grid grid-cols-2 gap-24 py-24">
          {/* Left: 2x2 grid of square images */}
          <div className="grid grid-cols-2 gap-3 self-start">
            {Array.from({ length: 4 }).map((_, index) => {
              const imgSrc =
                plant?.default_image?.regular_url ||
                plant?.default_image?.medium_url ||
                plant?.default_image?.small_url ||
                "/favicon.ico";
              return (
                <div
                  key={index}
                  className="bg-muted aspect-square w-full overflow-hidden"
                >
                  <img
                    src={imgSrc}
                    alt={plant?.common_name || "Plant image"}
                    className="size-full object-cover"
                  />
                </div>
              );
            })}
          </div>

          {/* Right: Details */}
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight">
                {plant?.common_name || "Plant"}
              </h1>
              <p className="pt-2 text-lg">${getSizePrice(selectedSize)}</p>
            </div>

            <p className="text-xl">{plant?.description}</p>

            {/* Size selector */}
            <div className="pt-8">
              <p className="text-muted-foreground mb-2 text-lg">Size</p>
              <div className="flex items-center gap-3">
                {["S", "M", "L"].map((size) => {
                  const isSelected = selectedSize === size;
                  const isLarge = size === "L";
                  const baseClasses =
                    "relative size-12 border flex items-center justify-center text-sm transition-colors";
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        !isLarge && setSelectedSize(size as "S" | "M")
                      }
                      disabled={isLarge}
                      className={[
                        baseClasses,
                        isLarge
                          ? "border-foreground/30 text-foreground/40 cursor-not-allowed"
                          : isSelected
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-foreground/60 hover:border-foreground/80",
                      ].join(" ")}
                      aria-pressed={isSelected}
                    >
                      <span className="text-lg font-semibold">{size}</span>
                      {isLarge && (
                        <span className="bg-foreground/40 pointer-events-none absolute top-1/2 left-0 h-px w-full -translate-y-1/2 -rotate-45" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to cart + Quantity */}
            <div className="-mt-3 flex items-end gap-4">
              <Button
                className="h-12 px-32"
                onClick={handleAddToCart}
                disabled={!plant}
              >
                {isInCart(plant?.id || 0) ? "ADDED TO CART" : "ADD TO CART"}
              </Button>

              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1 text-lg">
                  Quantity
                </span>
                <div className="border-foreground/60 inline-flex items-center rounded-md border">
                  <button
                    type="button"
                    className="px-3 py-2 text-xl leading-none"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    –
                  </button>
                  <div className="min-w-10 px-4 py-2 text-center select-none">
                    {quantity}
                  </div>
                  <button
                    type="button"
                    className="px-3 py-2 text-xl leading-none"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-sm">
              Free standard shipping
            </p>
          </div>
        </div>
      </div>

      {/* New section with accordion and details */}
      <div className="bg-secondary my-10 w-full">
        <div className="container mx-auto px-12 py-6">
          <div className="flex">
            {/* Left column - 1/5 width with accordion */}
            <div className="w-1/5 pr-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="plant-care" className="border-none">
                  <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-light">Plant Care</h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 pl-4">
                      {[
                        { id: "watering", title: "Watering" },
                        { id: "sunlight", title: "Sunlight" },
                        { id: "soil", title: "Soil & Fertilizing" },
                        { id: "humidity", title: "Humidity" },
                        { id: "toxicity", title: "Toxicity" },
                        { id: "benefits", title: "Benefits" },
                      ].map((item) => (
                        <div
                          key={item.id}
                          className={`relative flex cursor-pointer items-center justify-between rounded-md py-2 transition-colors`}
                          onClick={() => setSelectedCareItem(item.id)}
                        >
                          <span
                            className={`pl-6 text-sm transition-all ${
                              selectedCareItem === item.id
                                ? "text-foreground font-semibold"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.title}
                          </span>
                          {selectedCareItem === item.id && (
                            <div className="bg-primary absolute right-0 h-6 w-1 rounded-l-3xl"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="origin-story" className="border-none">
                  <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-light">Origin Story</h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground text-sm">
                      The fascinating history and origin of this plant species.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="scientific-data" className="border-none">
                  <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-light">Scientific Data</h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground text-sm">
                      Scientific classification, research, and botanical
                      information.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Vertical separator line */}
            <div className="bg-primary mx-6 -my-6 w-px"></div>

            {/* Right column - 4/5 width with watering information */}
            <div className="w-4/5">
              <h2 className="mb-4 text-4xl font-semibold">Watering</h2>
              {wateringGuide?.data?.[0]?.section?.[0] ? (
                <div className="space-y-4">
                  <p className="text-xl leading-relaxed">
                    {wateringGuide.data[0].section[0].description}
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground text-xl">
                  Loading watering information...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* You'll love these too section */}
      <div className="container mx-auto px-8 pt-16 pb-32">
        <h2 className="mb-4 text-left text-6xl font-semibold">
          <span className="text-primary">You'll love</span> these too...
        </h2>
        <div className="mt-8 mb-12 h-px w-full bg-black"></div>

        <div className="grid grid-cols-4 gap-6">
          {recommendedPlants.map((plant) => (
            <div
              key={plant.id}
              className="flex flex-col overflow-hidden rounded-lg bg-white p-4 drop-shadow-sm"
            >
              {/* Plant Image */}
              <div className="relative h-42 w-full overflow-hidden rounded-md">
                {plant.default_image ? (
                  <img
                    src={plant.default_image.medium_url}
                    alt={plant.common_name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-100">
                    <p className="text-gray-400">No image</p>
                  </div>
                )}

                {/* 25% off badge */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="relative">
                    <div className="bg-primary text-primary-foreground rounded-md p-2 text-center text-xs font-bold">
                      25% OFF
                    </div>
                  </div>
                </div>
              </div>

              {/* Plant Info */}
              <div className="mt-3 flex flex-1 flex-col">
                <h3 className="ps-2 text-xl font-bold text-gray-900">
                  {plant.common_name}
                </h3>

                {/* Price with sale styling */}
                <div className="mb-4 flex items-center gap-2 ps-2">
                  <p className="text-xl">$350</p>
                  <p className="text-lg text-red-400 line-through">$450</p>
                </div>

                {/* Buy Button */}
                <Button
                  asChild
                  className="mt-auto h-16 w-full text-xl font-bold"
                >
                  <Link href={`/plant?id=${plant.id}`}>Buy</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
