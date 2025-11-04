import { group, text } from "@clack/prompts";

import { DEFAULT_CONFIG } from "../constants/baseConfig";
import { type BaseConfig } from "../domain";

import { TextValidation } from "./TextValidation";
import { wrapToNumber } from "./wrapToNumber";

export function promptBaseConfig(): Promise<BaseConfig> {
  return group({
    populationSize: wrapToNumber(() =>
      text({
        message: "Population size",
        initialValue:
          DEFAULT_CONFIG.populationSize.toString(),
        placeholder:
          DEFAULT_CONFIG.populationSize.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    maxGenerations: wrapToNumber(() =>
      text({
        message: "Max generations",
        initialValue:
          DEFAULT_CONFIG.maxGenerations.toString(),
        placeholder:
          DEFAULT_CONFIG.maxGenerations.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    tournamentSize: wrapToNumber(() =>
      text({
        message: "Tournament size",
        initialValue:
          DEFAULT_CONFIG.tournamentSize.toString(),
        placeholder:
          DEFAULT_CONFIG.tournamentSize.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    stagnationThreshold: wrapToNumber(() =>
      text({
        message: "Stagnation threshold",
        initialValue:
          DEFAULT_CONFIG.stagnationThreshold.toString(),
        placeholder:
          DEFAULT_CONFIG.stagnationThreshold.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    eliteCount: wrapToNumber(() =>
      text({
        message: "Elite count",
        initialValue: DEFAULT_CONFIG.eliteCount.toString(),
        placeholder: DEFAULT_CONFIG.eliteCount.toString(),
        validate: TextValidation.validatePositiveInteger,
      })
    ),

    crossoverRate: wrapToNumber(() =>
      text({
        message: "Crossover rate",
        initialValue:
          DEFAULT_CONFIG.crossoverRate.toString(),
        placeholder:
          DEFAULT_CONFIG.crossoverRate.toString(),
        validate: TextValidation.validatePositiveReal,
      })
    ),

    mutationRate: wrapToNumber(() =>
      text({
        message: "Mutation rate",
        initialValue:
          DEFAULT_CONFIG.crossoverRate.toString(),
        placeholder:
          DEFAULT_CONFIG.crossoverRate.toString(),
        validate: TextValidation.validatePositiveReal,
      })
    ),
  });
}
