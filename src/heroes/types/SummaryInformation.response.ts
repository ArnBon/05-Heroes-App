import type { Hero } from "./heroes.interface";

/*
1. Interfaz de respuesta del resumen (src/heroes/interfaces/SummaryInformation.response.ts)
*/

export interface SummaryInformationResponse {
  totalHeroes: number;
  strongestHero: Hero;
  smartestHero: Hero;
  heroCount: number;
  villainCount: number;
}