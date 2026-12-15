import { useEffect, useState } from 'react';
import { INITIAL_PLANTS } from '../data/initialPlants';
import { INITIAL_REVIEWS } from '../data/initialReviews';
import type { AvailabilityStatus, Plant, Review } from '../types';

const PLANTS_STORAGE_KEY = 'dedik_keceng_plants_v1';
const REVIEWS_STORAGE_KEY = 'dedik_keceng_reviews_v1';

function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) {
      return fallback;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

export function useStore() {
  const [plants, setPlants] = useState<Plant[]>(() =>
    readFromStorage<Plant[]>(PLANTS_STORAGE_KEY, INITIAL_PLANTS),
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    readFromStorage<Review[]>(REVIEWS_STORAGE_KEY, INITIAL_REVIEWS),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(PLANTS_STORAGE_KEY, JSON.stringify(plants));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [plants]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [reviews]);

  const addPlant = (plantData: Omit<Plant, 'id'>) => {
    const newPlant: Plant = {
      ...plantData,
      id: `tanaman-${Date.now()}`,
    };
    setPlants((prev) => [newPlant, ...prev]);
    return newPlant;
  };

  const updatePlant = (id: string, updated: Partial<Omit<Plant, 'id'>>) => {
    setPlants((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item)),
    );
  };

  const togglePlantStatus = (id: string) => {
    setPlants((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus: AvailabilityStatus =
          item.status === 'Tersedia' ? 'Tanyakan Ketersediaan' : 'Tersedia';
        return { ...item, status: nextStatus };
      }),
    );
  };

  const deletePlant = (id: string) => {
    setPlants((prev) => prev.filter((item) => item.id !== id));
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'dateLabel'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      dateLabel: 'Baru saja',
    };
    setReviews((prev) => [newReview, ...prev]);
    return newReview;
  };

  const resetDemoData = () => {
    setPlants(INITIAL_PLANTS);
    setReviews(INITIAL_REVIEWS);
    try {
      window.localStorage.setItem(
        PLANTS_STORAGE_KEY,
        JSON.stringify(INITIAL_PLANTS),
      );
      window.localStorage.setItem(
        REVIEWS_STORAGE_KEY,
        JSON.stringify(INITIAL_REVIEWS),
      );
    } catch {
      // Ignore
    }
  };

  return {
    plants,
    reviews,
    addPlant,
    updatePlant,
    togglePlantStatus,
    deletePlant,
    addReview,
    resetDemoData,
  };
}
