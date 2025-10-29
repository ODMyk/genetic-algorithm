import type { Route } from "./Route";

export interface Solution {
  route: Route;
  distance: number;
  generation: number;
}

export function create(init: Solution): Solution {
  return {
    ...init,
  };
}

export const Solution = {
  create,
};
