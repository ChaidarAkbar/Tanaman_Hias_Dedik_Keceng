export type PlantCategory =
  | 'Bugenvil'
  | 'Bonsai'
  | 'Anggrek Tanah'
  | 'Tanaman Kafe & Dekorasi';

export type AvailabilityStatus = 'Tersedia' | 'Tanyakan Ketersediaan';

export interface Plant {
  id: string;
  name: string;
  category: PlantCategory;
  price: number;
  status: AvailabilityStatus;
  isBestSeller?: boolean;
  imageUrl: string;
  shortDescription: string;
  fullDescription: string;
  potSize: string;
  sunlight: string;
  wateringTip: string;
}

export interface Review {
  id: string;
  name: string;
  roleOrArea: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export interface GardenService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconName: 'trees' | 'sprout' | 'scissors';
}

export interface GardenPortfolioItem {
  id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface CareGuide {
  id: string;
  plantType: string;
  title: string;
  summary: string;
  sunlight: string;
  watering: string;
  steps: string[];
  proTip: string;
}

export interface PresetPhoto {
  label: string;
  category: PlantCategory;
  url: string;
}
