export interface City {
  name: string;
  x: number;
  y: number;
}

export function create(init: City): City {
  return {
    ...init,
  };
}

export const City = {
  create,
};
