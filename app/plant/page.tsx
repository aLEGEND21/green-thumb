"use client";

import PageHeader from "@/components/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import {
  getPlantDetails,
  getRecommendedPlants,
  getWateringGuide,
} from "@/lib/plant-actions";
import { DetailPlant, ListPlant, WateringGuideResponse } from "@/types/plant";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

function PlantPageContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { addToCart, isInCart } = useCart();

  const [plant, setPlant] = useState<DetailPlant | null>(null);
  const [wateringGuide, setWateringGuide] =
    useState<WateringGuideResponse | null>(null);
  const [recommendedPlants, setRecommendedPlants] = useState<ListPlant[]>([]);
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L">("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedCareItem, setSelectedCareItem] = useState<string>("watering");

  // Load all data server-side
  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      const plant = await getPlantDetails(id);
      const wateringGuide = await getWateringGuide(id);
      const recommendedResponse = await getRecommendedPlants(1, 4);
      const recommendedPlants = recommendedResponse.data;
      setPlant(plant);
      setWateringGuide(wateringGuide);
      setRecommendedPlants(recommendedPlants);
    };
    fetchData();
  }, [id]);

  if (!id) {
    return <div>No plant ID provided</div>;
  }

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

    // Show success toast
    toast.success("Added to cart!", {
      description: `${quantity} ${plant.common_name}${quantity > 1 ? "s" : ""} added to your cart.`,
      duration: 3000,
    });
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

      <div className="container mx-auto px-4 pt-4 md:px-8">
        <Link href="/" className="text-muted-foreground text-2xl">
          {"<"} Back to Search
        </Link>
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 md:gap-24 md:py-24">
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
                  <Image
                    src={imgSrc}
                    alt={plant?.common_name || "Plant image"}
                    width={600}
                    height={400}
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
            <div className="pt-8 pb-4 md:pb-0">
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
            <div className="flex flex-col gap-4 md:-mt-3 md:flex-row md:items-end">
              <Button
                className="h-12 w-full px-32 md:w-auto"
                onClick={handleAddToCart}
                disabled={!plant}
              >
                {isInCart(plant?.id || 0) ? "ADDED TO CART" : "ADD TO CART"}
              </Button>

              <div className="flex w-full flex-col md:w-auto">
                <span className="text-muted-foreground mb-1 text-lg">
                  Quantity
                </span>
                <div className="border-foreground/60 flex w-full items-center rounded-md border md:inline-flex md:w-auto">
                  <button
                    type="button"
                    className="px-3 py-2 text-xl leading-none"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    –
                  </button>
                  <div className="min-w-10 flex-1 px-4 py-2 text-center select-none md:flex-none">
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
        <div className="container mx-auto px-4 py-6 md:px-12">
          <div className="flex flex-col md:flex-row">
            {/* Left column - 1/5 width with accordion */}
            <div className="w-full pb-6 md:w-1/5 md:pr-6 md:pb-0">
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="plant-care"
              >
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
            <div className="bg-primary hidden h-px w-full md:mx-6 md:-my-6 md:block md:h-auto md:w-px"></div>

            {/* Right column - 4/5 width with watering information */}
            <div className="w-full md:w-4/5">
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
      <div className="container mx-auto px-4 pt-8 pb-16 md:px-8 md:pt-16 md:pb-32">
        <h2 className="mb-4 text-left text-3xl font-semibold md:text-6xl">
          <span className="text-primary">You&apos;ll love</span> these too...
        </h2>
        <div className="mt-8 mb-12 h-px w-full bg-black"></div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
          {recommendedPlants.slice(0, 4).map((plant) => (
            <div
              key={plant.id}
              className="flex flex-col overflow-hidden rounded-lg bg-white p-4 drop-shadow-sm"
            >
              {/* Plant Image */}
              <div className="relative h-42 w-full overflow-hidden rounded-md">
                {plant.default_image ? (
                  <Image
                    src={plant.default_image.medium_url}
                    alt={plant.common_name}
                    width={300}
                    height={168}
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

export default function PlantPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PlantPageContent />
    </Suspense>
  );
}
