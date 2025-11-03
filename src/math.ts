export const math = {
  get_gaussian_kernel(size: number, sigma: number, kernel: Float32Array, offset: number): void {
    let sum = 0.0;
    for (let i = 0; i < size; i++) {
      const x = i - (size - 1) / 2;
      const value = Math.exp(-(x * x) / (2 * sigma * sigma));
      kernel[i] = value;
      sum += value;
    }
    for (let i = 0; i < size; i++) {
      kernel[i] /= sum;
    }
  },

  qsort(arr: number[], left: number, right: number, cmp: (a: number, b: number) => boolean): void {
    if (left >= right) return;
    const pivot = arr[Math.floor((left + right) / 2)];
    const index = math.partition(arr, left, right, pivot, cmp);
    math.qsort(arr, left, index - 1, cmp);
    math.qsort(arr, index, right, cmp);
  },

  partition(arr: number[], left: number, right: number, pivot: number, cmp: (a: number, b: number) => boolean): number {
    while (left <= right) {
      while (cmp(arr[left], pivot)) left++;
      while (cmp(pivot, arr[right])) right--;
      if (left <= right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
      }
    }
    return left;
  },

  median(arr: number[], left: number, right: number): number {
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  },

  add(a: number, b: number): number {
    return a + b;
  }
};