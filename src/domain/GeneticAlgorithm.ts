import type { City } from "./City";
import type { Solution } from "./Solution";

export interface GeneticAlgorithm {
  solve(cities: City[]): Solution;
}
