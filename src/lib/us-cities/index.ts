import { CITIES_EAST } from "./east";
import { CITIES_SOUTH } from "./south";
import { CITIES_WEST } from "./west";
import type { USCity } from "./types";

export type { USCity } from "./types";

/** City guides were first published on this date. */
export const US_CITIES_UPDATED = "2026-12-11";

export const US_CITIES: USCity[] = [...CITIES_SOUTH, ...CITIES_WEST, ...CITIES_EAST];

export function getUSCity(state: string, city: string): USCity | undefined {
  return US_CITIES.find((c) => c.state === state && c.slug === city);
}

export function citiesForState(state: string): USCity[] {
  return US_CITIES.filter((c) => c.state === state);
}

export function usCityPath(c: Pick<USCity, "state" | "slug">): string {
  return `/locations/${c.state}/${c.slug}`;
}
