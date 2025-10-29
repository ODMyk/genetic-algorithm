import { readFile } from "fs/promises";

import {
  intro,
  isCancel,
  log,
  outro,
  text,
} from "@clack/prompts";

import { DEFAULT_CONFIG } from "./constants/baseConfig";
import { ApplicationConfig } from "./domain";
import { askYesNo } from "./services/askYesNo";
import { GeneticAlgorithmBase } from "./services/GeneticAlgorithmBase";
import { interrupt } from "./services/interrupt";
import { promptBaseConfig } from "./services/promptBaseConfig";

let baseConfig = DEFAULT_CONFIG;

try {
  intro("Genetic Algorithm");

  const rewriteConfig = await askYesNo(
    "Rewrite default config ?"
  );

  if (rewriteConfig) {
    baseConfig = await promptBaseConfig();
  }

  const dataPath = await text({
    message: "Provide a path to the data file",
    placeholder: "./data.json",
    defaultValue: "./data.json",
  });

  if (isCancel(dataPath)) {
    interrupt();
  }

  const dataRaw = await readFile(dataPath, "utf-8");
  const cities = JSON.parse(dataRaw);

  if (isCancel(dataPath)) {
    interrupt();
  }

  const config = ApplicationConfig.create({
    ...baseConfig,
    dataPath,
  });

  const algorithm = new GeneticAlgorithmBase(config);

  log.info("Starting the algorithm");

  const solution = algorithm.solve(cities);

  log.success(
    `Found solution on the ${solution.generation} generation\nDistance: ${solution.distance}\n${solution.route.join(" -> ")}`
  );

  outro("Program finished");
} catch (error) {
  if (
    error instanceof Error &&
    error.message === "User interrupted"
  ) {
    outro("Program interrupted by user");
    process.exit(0);
  }

  log.error(error.message);
}
