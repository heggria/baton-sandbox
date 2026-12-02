import { sum } from "./sum.js";

export function mean(values) {
  if (values.length === 0) {
    return 0;
  }
  return values.reduce(sum, 0) / values.length;
}
