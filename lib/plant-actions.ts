"use server";

import { promises as fs } from "fs";
import path from "path";
import type {
  DetailPlant,
  WateringGuideResponse,
  ListPlant,
} from "@/types/plant";

// Server action to load plant details data
export async function getPlantDetails(id: string): Promise<DetailPlant | null> {
  const res = await fetch(
    `https://perenual.com/api/v2/species/details/${id}?key=${process.env.PERENUAL_API_KEY}`,
  );
  console.log(
    `[getPlantDetails] Ratelimit remaining: ${res.headers.get("X-RateLimit-Remaining")}`,
  );
  const data = await res.json();
  return data;
}

// Server action to load watering guide data
export async function getWateringGuide(
  id: string,
): Promise<WateringGuideResponse | null> {
  const res = await fetch(
    `https://perenual.com/api/species-care-guide-list?species_id=${id}&key=${process.env.PERENUAL_API_KEY}&type=watering`,
  );
  console.log(
    `[getWateringGuide] Ratelimit remaining: ${res.headers.get("X-RateLimit-Remaining")}`,
  );
  const data = await res.json();
  return data;
}

// Server action to load recommended plants data
export async function getRecommendedPlants(): Promise<ListPlant[]> {
  const res = await fetch(
    `https://perenual.com/api/species-list?key=${process.env.PERENUAL_API_KEY}`,
  );
  console.log(
    `[getRecommendedPlants] Ratelimit remaining: ${res.headers.get("X-RateLimit-Remaining")}`,
  );
  const data = await res.json();
  return data.data.slice(0, 4); // Return first 4 plants for recommendations
}
