export function add(a, b) {
  return a + b;
}

export function sum(numbers) {
  return numbers.reduce(add, 0);
}
