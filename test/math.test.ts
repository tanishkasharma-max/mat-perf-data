// test/math.test.ts
import { performance } from "node:perf_hooks";
const { math } = require("../src/math");

function measureTime(label: string, fn: () => void, iterations = 50) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  const end = performance.now();
  const total = end - start;
  console.log(`${label}: ${(total / iterations).toFixed(4)} ms/run (${total.toFixed(3)} ms total)`);
}

describe("math performance tests", () => {
  test("get_gaussian_kernel()", () => {
    const size = 7;
    const sigma = 1.0;
    const kernel = new Float32Array(size);

    const start = performance.now();
    math.get_gaussian_kernel(size, sigma, kernel, 0);
    const end = performance.now();

    const timeTaken = (end - start).toFixed(3);
    console.log(`get_gaussian_kernel(${size}, ${sigma}) took ${timeTaken} ms`);

    const sum = kernel.reduce((a: number, b: number) => a + b, 0);
    expect(sum).toBeCloseTo(1.0, 3);
  });

  test("get_gaussian_kernel() average runtime", () => {
    const size = 7;
    const sigma = 1.0;
    const kernel = new Float32Array(size);
    measureTime("get_gaussian_kernel", () => math.get_gaussian_kernel(size, sigma, kernel, 0));
  });

  test("qsort()", () => {
    const arr = Array.from({ length: 9 }, () => Math.random());
    measureTime("qsort", () => math.qsort([...arr], 0, arr.length - 1, (a: number, b: number) => a < b));
  });

  test("median()", () => {
    const arr = Array.from({ length: 5 }, () => Math.random());
    measureTime("median", () => math.median(arr, 0, arr.length - 1));
  });

  test("add()", () => {
    measureTime("add", () => math.add(2, 3), 100000);
  });
});