export interface BaseConfig {
  populationSize: number;
  maxGenerations: number;
  crossoverRate: number;
  mutationRate: number;
  tournamentSize: number;
  eliteCount: number;
  stagnationThreshold: number;
}

function create(init: BaseConfig): BaseConfig {
  return {
    ...init,
  };
}

export const BaseConfig = {
  create,
};
