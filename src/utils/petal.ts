/** Ovate bougainvillea bract shape (viewBox 0 0 24 30), tip at the bottom. */
export const PETAL_PATH =
  'M12 1C18.5 5.5 22.8 12.6 19.2 20.4C17.1 24.9 14 27.6 12 29C10 27.6 6.9 24.9 4.8 20.4C1.2 12.6 5.5 5.5 12 1Z';

/** Fine papery veins drawn on top of each petal. */
export const PETAL_VEIN_PATH =
  'M12 4.5V26M12 12L7.5 9M12 12L16.5 9M12 18L7 15.5M12 18L17 15.5';

/** Deterministic pseudo-random number in [0, 1) so renders stay pure. */
export function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
