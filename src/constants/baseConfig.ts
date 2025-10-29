import { BaseConfig } from "../domain";

export const DEFAULT_CONFIG = BaseConfig.create({
  populationSize: 2000,
  maxGenerations: 20000,
  crossoverRate: 0.9,
  mutationRate: 0.02,
  tournamentSize: 5,
  eliteCount: 1,
  stagnationThreshold: 5000,
});
