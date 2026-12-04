export function add(a, b) {
  return a + b;
}

export function sum(numbers) {
  return numbers.reduce(add, 0);
}

export function median(numbers) {
  if (numbers.length === 0) throw new RangeError("median of an empty list");
  const sorted = numbers.toSorted((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
