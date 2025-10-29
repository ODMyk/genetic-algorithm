## 🧬 Traveling Salesperson Problem (TSP) Solver: Genetic Algorithm Implementation

This project implements a solution to the NP-hard **Traveling Salesperson Problem (TSP)** using a **Genetic Algorithm (GA)**. The primary goal is to demonstrate the application of evolutionary computing to complex combinatorial optimization tasks and analyze the impact of **specialized crossover operators** on convergence and solution quality.

The entire computational core is implemented in **TypeScript** within the **Node.js** environment.

---

## Concept and Optimization Objectives

The system seeks to find the **shortest possible cyclic route** that visits a given set of $N$ cities, where each city is visited exactly once.

The solution focuses on maintaining the **validity of the route** (permutation) at every generation using specialized genetic operators, which is crucial for permutation-based problems like TSP.

### Key Components

- **Representation (Chromosome):** A permutation (array of city names, e.g., `['Lviv', 'Kyiv', 'Odesa']`) representing the order of visits.
- **Fitness Function:** Defined as the **inverse** of the total route length ($\text{Fitness} = 1 / L(P)$) to transform the minimization task (shortest distance) into a maximization problem (highest fitness).
- **Constraints:** The route must be a valid closed loop (permutation, ensuring no city is repeated or missed).

### Research Focus

The core research task is to study the effect of key genetic operations on exploration and exploitation:

- **Order Crossover (OX1):** The primary recombination mechanism, designed to preserve the absolute positions and relative order of city sub-sequences. This operator is crucial for **exploiting** good partial routes (edges).
- **Swap Mutation:** A localized mutation mechanism (swapping two city positions) used for **exploring** the solution space and **escaping local optima**.
- **Adaptive Termination:** The algorithm utilizes a **Stagnation Threshold** (`stagnationThreshold`) to stop execution if the best solution is not improved over a set number of generations, saving computational resources.

---

## Architecture and Technologies

| Component            | Technology / Pattern           | Purpose                                                                                                                   |
| :------------------- | :----------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| **Language/Runtime** | **TypeScript** / Node.js       | Provides type safety for managing cities, configuration, and routes. Executes the computational core.                     |
| **Data Structure**   | `Map<string, number>`          | Used to cache all pair-wise **Euclidean distances** between cities for $\mathcal{O}(1)$ lookup during fitness evaluation. |
| **Selection**        | **Tournament Selection**       | Fast and effective selection method that controls selection pressure via the `tournamentSize` parameter.                  |
| **Crossover**        | **OX1 (Order Crossover)**      | **Critical** operator that guarantees the generation of a valid permutation (no duplicates/missing cities).               |
| **GUI/API**          | Frontend (TBD) / Service Layer | Handles file loading of city coordinates and algorithm configuration, and presents the final route.                       |

---

## Installation

To install the project, clone the repository and install dependencies using any package manager for Node.js.

```bash
git clone [https://github.com/ODMyk/genetic-algorithm.git](https://github.com/ODMyk/genetic-algorithm.git)
cd tsp-ga-lab
```

### Using pnpm

```bash
pnpm i
```

### Using npm

```bash
npm i
```

### Using yarn

```bash
yarn
```

## Running

To run the project use script `run` from `package.json`

### Using pnpm

```bash
pnpm run run
```

### Using npm

```bash
npm run run
```

### Using yarn

```bash
yarn run
```

The program will prompt you to setup environment and then start the simulation
