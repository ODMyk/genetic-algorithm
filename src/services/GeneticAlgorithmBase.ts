import { log } from "@clack/prompts";

import type {
  ApplicationConfig,
  City,
  GeneticAlgorithm,
  Route,
  Solution,
} from "../domain";

import { shuffle } from "./shuffle";

type Generation = Solution[];

function createMutation(solution: Route): Route {
  const mutation = solution.slice();
  const left = Math.floor(Math.random() * solution.length);
  let right = left;

  while (right === left) {
    right = Math.floor(Math.random() * solution.length);
  }

  mutation[left] = solution[right];
  mutation[right] = solution[left];

  return mutation;
}

function createCrossover(
  parent1: Route,
  parent2: Route
): Route {
  const N = parent1.length;
  let cut1 = Math.floor(Math.random() * (N - 1));
  let cut2 = Math.floor(Math.random() * (N - 1)) + 1;

  if (cut1 > cut2) [cut1, cut2] = [cut2, cut1];

  const offspring: Route = new Array(N);

  const segment1 = parent1.slice(cut1, cut2);
  const segmentSet = new Set(segment1);

  for (let i = cut1; i < cut2; i++) {
    offspring[i] = parent1[i];
  }

  let fillIndex = cut2 % N;

  for (let i = 0; i < N; i++) {
    const parent2Index = (cut2 + i) % N;
    const city = parent2[parent2Index];

    if (!segmentSet.has(city)) {
      offspring[fillIndex] = city;
      fillIndex = (fillIndex + 1) % N;
    }
  }

  return offspring;
}

export class GeneticAlgorithmBase
  implements GeneticAlgorithm
{
  private stagnationCounter = 0;

  private readonly distanceMap: Map<string, number> =
    new Map();

  constructor(private readonly config: ApplicationConfig) {}

  private selectParent(generation: Generation): Solution {
    const candidates = shuffle(
      Array.from(
        { length: this.config.tournamentSize },
        () => Math.floor(Math.random() * generation.length)
      )
    );

    return generation[
      candidates.reduce((a, b) =>
        generation[a].distance < generation[b].distance
          ? a
          : b
      )
    ];
  }

  private calculateDistance(route: Route): number {
    return route.reduce((acc, b, i) => {
      const next = this.distanceMap.get(
        `${b}-${route[(i + 1) % route.length]}`
      );

      if (!next) {
        throw new Error("Invalid route");
      }

      return acc + next;
    }, 0);
  }

  private makeChild(
    parent1: Solution,
    parent2: Solution
  ): Solution {
    const willMutate =
      Math.random() < this.config.mutationRate;
    const willCross =
      Math.random() < this.config.crossoverRate;

    const candidate = willCross
      ? createCrossover(parent1.route, parent2.route)
      : Math.random() < 0.5
        ? parent1.route
        : parent2.route;

    const route = willMutate
      ? createMutation(candidate)
      : candidate;

    return {
      route,
      distance: this.calculateDistance(route),
      generation: parent1.generation + 1,
    };
  }

  private initDistances(cities: City[]): void {
    for (let i = 0; i < cities.length; i++) {
      for (let j = i + 1; j < cities.length; j++) {
        const key1 = `${cities[i].name}-${cities[j].name}`;
        const key2 = `${cities[j].name}-${cities[i].name}`;

        const distance = Math.sqrt(
          Math.pow(cities[i].x - cities[j].x, 2) +
            Math.pow(cities[i].y - cities[j].y, 2)
        );

        this.distanceMap.set(key1, distance);
        this.distanceMap.set(key2, distance);
      }
    }
  }

  private initGeneration(cities: Route): Generation {
    return Array.from(
      { length: this.config.populationSize },
      () => {
        const route = shuffle(cities);

        return {
          route,
          distance: this.calculateDistance(route),
          generation: 1,
        };
      }
    );
  }

  public solve(cities: City[]): Solution {
    this.distanceMap.clear();
    this.initDistances(cities);

    let currentGeneration = this.initGeneration(
      cities.map((city) => city.name)
    );

    let bestResult = currentGeneration.reduce((a, b) =>
      a.distance < b.distance ? a : b
    );

    log.message(
      `Generation: ${currentGeneration[0].generation} | Distance: ${bestResult.distance}`
    );

    while (
      this.stagnationCounter <
        this.config.stagnationThreshold &&
      currentGeneration[0].generation <
        this.config.maxGenerations
    ) {
      currentGeneration = currentGeneration
        .sort((a, b) => a.distance - b.distance)
        .slice(0, this.config.eliteCount)
        .map((solution) => ({
          ...solution,
          generation: solution.generation + 1,
        }))
        .concat(
          Array.from(
            {
              length:
                this.config.populationSize -
                this.config.eliteCount,
            },
            () =>
              this.makeChild(
                this.selectParent(currentGeneration),
                this.selectParent(currentGeneration)
              )
          )
        );

      const newBestResult = currentGeneration.reduce(
        (a, b) => (a.distance < b.distance ? a : b)
      );

      if (newBestResult.distance < bestResult.distance) {
        this.stagnationCounter = 0;
        bestResult = newBestResult;

        log.message(
          `Generation: ${bestResult.generation} | Distance: ${bestResult.distance}`
        );
      } else {
        this.stagnationCounter++;
      }
    }

    log.info(
      `Stopped on generation ${currentGeneration[0].generation}. Reason: ${
        this.stagnationCounter >=
        this.config.stagnationThreshold
          ? "stagnation threshold reached"
          : "max generations reached"
      }`
    );

    return bestResult;
  }
}
