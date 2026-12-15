export const PETAL_BURST_EVENT = 'dedik:petal-burst';

export interface PetalBurstDetail {
  x: number;
  y: number;
}

export function burstPetalsAt(x: number, y: number): void {
  window.dispatchEvent(
    new CustomEvent<PetalBurstDetail>(PETAL_BURST_EVENT, { detail: { x, y } }),
  );
}

export function burstFromElement(el: Element | null): void {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  burstPetalsAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
}

/** Burst at the pointer, or at the element centre for keyboard activation. */
export function burstFromEvent(event: {
  clientX: number;
  clientY: number;
  currentTarget: Element;
}): void {
  if (event.clientX === 0 && event.clientY === 0) {
    burstFromElement(event.currentTarget);
    return;
  }
  burstPetalsAt(event.clientX, event.clientY);
}
