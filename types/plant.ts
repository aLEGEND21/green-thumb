export interface ListPlant {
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

export interface DetailPlant {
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
  origin: string[];
  type: string;
  dimensions: Array<{
    type: string;
    min_value: number;
    max_value: number;
    unit: string;
  }>;
  cycle: string;
  attracts: string[];
  propagation: string[];
  hardiness: {
    min: string;
    max: string;
  };
  hardiness_location: {
    full_url: string;
    full_iframe: string;
  };
  watering: string;
  watering_general_benchmark: {
    value: string;
    unit: string;
  };
  plant_anatomy: string[];
  sunlight: string[];
  pruning_month: string[];
  pruning_count: string[];
  seeds: boolean;
  maintenance: string | null;
  care_guides: string;
  soil: string[];
  growth_rate: string;
  drought_tolerant: boolean;
  salt_tolerant: boolean;
  thorny: boolean;
  invasive: boolean;
  tropical: boolean;
  indoor: boolean;
  care_level: string;
  pest_susceptibility: string[];
  flowers: boolean;
  flowering_season: string | null;
  cones: boolean;
  fruits: boolean;
  edible_fruit: boolean;
  harvest_season: string | null;
  leaf: boolean;
  edible_leaf: boolean;
  cuisine: boolean;
  medicinal: boolean;
  poisonous_to_humans: boolean;
  poisonous_to_pets: boolean;
  description: string;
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
  other_images: string;
  xWateringQuality: string;
  xWateringPeriod: string;
  xWateringAvgVolumeRequirement: string;
  xWateringDepthRequirement: string;
  xWateringBasedTemperature: string;
  xWateringPhLevel: string;
  xSunlightDuration: string;
  xTemperatureTolence: string;
  xPlantSpacingRequirement: string;
}

export interface WateringSection {
  id: number;
  type: string;
  description: string;
}

export interface WateringGuide {
  id: number;
  species_id: number;
  common_name: string;
  scientific_name: string[];
  section: WateringSection[];
}

export interface WateringGuideResponse {
  data: WateringGuide[];
  to: number;
  per_page: number;
  current_page: number;
  from: number;
  last_page: number;
  total: number;
}

export interface PlantListResponse {
  data: ListPlant[];
  to: number;
  per_page: number;
  current_page: number;
  from: number;
  last_page: number;
  total: number;
}
