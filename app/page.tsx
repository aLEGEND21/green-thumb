"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Define the type for plant data
interface Plant {
  id: number;
  common_name: string;
  scientific_name: string[];
  other_name: string[];
  family: string | null;
  hybrid: string | null;
  authority: string | null;
  subspecies: string | null;
  cultivar: string | null;
  variety: string | null;
  species_epithet: string;
  genus: string;
  default_image: {
    license: number;
    license_name: string;
    license_url: string;
    original_url: string;
    regular_url: string;
    medium_url: string;
    small_url: string;
    thumbnail: string;
  } | null;
}

export default function Home() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPlants = async () => {
      try {
        const response = await fetch("/sample.json");
        const data = await response.json();
        setPlants(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error loading plants:", error);
        setLoading(false);
      }
    };

    loadPlants();
  }, []);

  return (
    <div>
      <PageHeader
        title="Shop"
        description="Find the perfect plant for your space"
      />
      <div className="container mx-auto px-8 pt-15 pb-25">
        {/* Sort by and showing # of products */}
        <div className="mb-4 flex w-full flex-col items-end gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex min-w-[150px] items-center justify-between rounded-none border border-black bg-transparent px-4 py-2 hover:bg-gray-50"
              >
                <div className="flex gap-2">
                  <span className="text-muted-foreground">Sort by</span>
                  <span className="font-bold">Popular</span>
                </div>
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
              <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
              <DropdownMenuItem>Newest</DropdownMenuItem>
              <DropdownMenuItem>Oldest</DropdownMenuItem>
              <DropdownMenuItem>A to Z</DropdownMenuItem>
              <DropdownMenuItem>Z to A</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <p className="text-sm">
            {loading ? "Loading..." : `Showing ${plants.length} products`}
          </p>
        </div>

        <div className="flex gap-24">
          {/* Filters column */}
          <div className="flex w-1/4 flex-col gap-4">
            {/* Categories */}
            <div className="w-full rounded-md border border-gray-200 p-4 shadow-md">
              <Accordion type="single" collapsible>
                <AccordionItem value="categories" className="border-none">
                  <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-light">All Categories</h3>
                      <p className="text-muted-foreground text-sm font-light">
                        Plants on Sale
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pl-4">
                      <Accordion type="single" collapsible>
                        <AccordionItem value="indoor" className="border-none">
                          <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                            <div className="flex-1 text-left">
                              <h4 className="text-lg font-light">
                                Indoor Plants
                              </h4>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="pt-2 pl-4">
                              <p className="text-sm text-gray-600">
                                Indoor plant options
                              </p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="outdoor" className="border-none">
                          <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                            <div className="flex-1 text-left">
                              <h4 className="text-lg font-light">
                                Outdoor Plants
                              </h4>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="pt-2 pl-4">
                              <p className="text-sm text-gray-600">
                                Outdoor plant options
                              </p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="sun" className="border-none">
                          <AccordionTrigger className="flex-row-reverse items-center justify-start gap-3 py-2 hover:no-underline">
                            <div className="flex-1 text-left">
                              <h4 className="text-lg font-light">
                                Sun Requirements
                              </h4>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="pt-2 pl-4">
                              <p className="text-sm text-gray-600">
                                Sun requirement options
                              </p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Price */}
            <div className="w-full rounded-md border border-gray-200 p-4 shadow-md">
              <Accordion type="single" collapsible>
                <AccordionItem value="price" className="border-none">
                  <AccordionTrigger className="-mx-16 items-center justify-around py-2 hover:no-underline">
                    <p className="text-xl font-light">Price</p>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-2 pl-4">
                      <p className="text-sm text-gray-600">
                        Price range options
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Include */}
            <div className="w-full rounded-md border border-gray-200 p-4 shadow-md">
              <div className="py-2 pl-2">
                <p className="text-xl font-light">Include</p>
              </div>
              <div className="pt-2 pl-4">
                <RadioGroup
                  defaultValue="planter"
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="planter" id="planter" />
                    <label htmlFor="planter" className="text-sm">
                      Planter
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="flowers" id="flowers" />
                    <label htmlFor="flowers" className="text-sm">
                      Flowers
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="care" id="care" />
                    <label htmlFor="care" className="text-sm">
                      Care
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="heat_pack" id="heat_pack" />
                    <label htmlFor="heat_pack" className="text-sm">
                      Heat Pack
                    </label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Products column */}
          <div className="grid w-3/4 grid-cols-3 gap-6">
            {plants.slice(0, 9).map((plant) => (
              <div
                key={plant.id}
                className="flex flex-col overflow-hidden rounded-lg bg-white p-4 drop-shadow-sm"
              >
                {/* Plant Image */}
                <div className="h-42 w-full overflow-hidden rounded-md">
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
                </div>

                {/* Plant Info */}
                <div className="mt-3 flex flex-1 flex-col">
                  <h3 className="ps-2 text-xl font-bold text-gray-900">
                    {plant.common_name}
                  </h3>

                  {/* Price - using a placeholder since it's not provided by the API */}
                  <p className="mb-4 ps-2 text-xl">$ 350</p>

                  {/* Buy Button */}
                  <Button className="mt-auto h-16 w-full text-xl font-bold">
                    Buy
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
