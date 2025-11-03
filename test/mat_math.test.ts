
import { performance } from "node:perf_hooks";
const { matmath } = require("../src/mat_math");

function createMatrix(rows: number, cols: number) {
  return { rows, cols, data: new Float32Array(rows * cols) };
}

function measureTime(label: string, fn: () => void, iterations = 50) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  const end = performance.now();
  const total = end - start;
  console.log(`${label}: ${(total / iterations).toFixed(4)} ms/run (${total.toFixed(3)} ms total)`);
}

describe("matmath performance tests", () => {
  test("identity()", () => {
    const M = createMatrix(5, 5);
    measureTime("The identity time:", () => matmath.identity(M, 1));
  });

  test("transpose()", () => {
    const A = createMatrix(50, 50);
    const At = createMatrix(50, 50);
    measureTime("The Transpose time:" , () => matmath.transpose(At, A));
  });

  test("multiply()", () => {
    const A = createMatrix(40, 40);
    const B = createMatrix(40, 40);
    const C = createMatrix(40, 40);
    measureTime("The Multiply time:", () => matmath.multiply(C, A, B));
  });

  test("multiply_ABt()", () => {
    const A = createMatrix(40, 40);
    const B = createMatrix(40, 40);
    const C = createMatrix(40, 40);
    measureTime("The Multiply_ABt time", () => matmath.multiply_ABt(C, A, B));
  });

  test("multiply_AtB()", () => {
    const A = createMatrix(40, 40);
    const B = createMatrix(40, 40);
    const C = createMatrix(40, 40);
    measureTime("The Multiply_AtB time:", () => matmath.multiply_AtB(C, A, B));
  });

  test("identity_3x3()", () => {
    const M = createMatrix(3, 3);
    measureTime("The identity_3x3 time:", () => matmath.identity_3x3(M, 1));
  });

  test("mat3x3_determinant()", () => {
    const M = createMatrix(3, 3);
    M.data.set([1, 2, 3, 0, 1, 4, 5, 6, 0]);
    measureTime("The Mat3x3_determinant time:", () => matmath.mat3x3_determinant(M), 1000);
  });

  test("determinant_3x3()", () => {
    measureTime(
      "The determinant_3x3 time:",
      () => matmath.determinant_3x3(1, 2, 3, 0, 1, 4, 5, 6, 0),
      1000
    );
  });
});