"use client";

import PageHeader from "@/components/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getRecommendedPlants } from "@/lib/plant-actions";
import type { ListPlant, PlantListResponse } from "@/types/plant";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [plants, setPlants] = useState<ListPlant[]>([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
    per_page: 30,
    from: 1,
    to: 0,
  });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const loadPlants = async (page: number) => {
    setLoading(true);
    try {
      const response: PlantListResponse = await getRecommendedPlants(page, 30);
      if (response && response.data && response.total !== undefined) {
        setPlants(response.data);
        setPagination({
          current_page: response.current_page,
          last_page: response.last_page,
          total: response.total,
          per_page: response.per_page,
          from: response.from,
          to: response.to,
        });
        setCurrentPage(page);
      } else {
        console.error("Invalid response format:", response);
      }
    } catch (error) {
      console.error("Error loading plants:", error);
      // Reset to safe defaults on error
      setPlants([]);
      setPagination({
        current_page: 1,
        last_page: 1,
        total: 0,
        per_page: 30,
        from: 1,
        to: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlants(1);
  }, []);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= pagination.last_page) {
      loadPlants(page);
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(
      pagination.last_page,
      startPage + maxVisiblePages - 1,
    );

    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    buttons.push(
      <Button
        key="prev"
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-8 min-w-[36px] items-center justify-center"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>,
    );

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <Button
          key={i}
          variant={i === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(i)}
          className="h-8 min-w-[36px]"
        >
          {i}
        </Button>,
      );
    }

    // Next button
    buttons.push(
      <Button
        key="next"
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === pagination.last_page}
        className="flex h-8 min-w-[36px] items-center justify-center"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>,
    );

    return buttons;
  };

  return (
    <div>
      <PageHeader
        title="Shop"
        description="Find the perfect plant for your space"
      />
      <div className="container mx-auto px-4 pt-8 pb-16 md:px-8 md:pt-15 md:pb-25">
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
            {loading
              ? "Loading products..."
              : `Showing ${pagination.from}-${pagination.to} of ${pagination.total} products`}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:gap-24">
          {/* Filters column */}
          <div className="flex w-full flex-col gap-4 md:w-1/4">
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
          <div className="w-full md:w-3/4">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                {Array.from({ length: 30 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex flex-col overflow-hidden rounded-lg bg-white p-4 drop-shadow-sm"
                  >
                    <div className="h-42 w-full animate-pulse rounded-md bg-gray-200"></div>
                    <div className="mt-3 flex flex-1 flex-col">
                      <div className="mb-2 h-6 w-3/4 animate-pulse rounded bg-gray-200"></div>
                      <div className="mb-4 h-6 w-1/2 animate-pulse rounded bg-gray-200"></div>
                      <div className="mt-auto h-16 w-full animate-pulse rounded bg-gray-200"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                {plants.map((plant) => (
                  <div
                    key={plant.id}
                    className="flex flex-col overflow-hidden rounded-lg bg-white p-4 drop-shadow-sm"
                  >
                    {/* Plant Image */}
                    <div className="h-42 w-full overflow-hidden rounded-md">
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
                    </div>

                    {/* Plant Info */}
                    <div className="mt-3 flex flex-1 flex-col">
                      <h3 className="ps-2 text-xl font-bold text-gray-900">
                        {plant.common_name}
                      </h3>

                      {/* Price - using a placeholder since it's not provided by the API */}
                      <p className="mb-4 ps-2 text-xl">$ 350</p>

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
            )}

            {/* Pagination */}
            {!loading && pagination.last_page > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex max-w-full items-center gap-1 overflow-x-auto px-4 sm:gap-2">
                  {renderPaginationButtons()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
