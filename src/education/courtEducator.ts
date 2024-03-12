import { ProbabilityMap } from "../probability";

// Are these the actual numbers, or is this just a test?
function courtEducator(conditions: any): ProbabilityMap {
  const p1 = 10;
  const p2 = 40;
  const p3 = 50;
  const total = p1 + p2 + p3;
  return new Map([
    [4, p1 / total],
    [3, p2 / total],
    [2, p3 / total]
  ]);
}

export { courtEducator };
