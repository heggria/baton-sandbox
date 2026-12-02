import { sum } from "./sum.js";

export function mean(values) {
  return values.reduce(sum) / values.length;
}
