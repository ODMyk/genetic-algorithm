import type { BaseConfig } from "./BaseConfig";

export interface ApplicationConfig extends BaseConfig {
  dataPath: string;
}

function create(
  init: ApplicationConfig
): ApplicationConfig {
  return {
    ...init,
  };
}

export const ApplicationConfig = {
  create,
};
