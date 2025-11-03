// src/matmath.js
const matmath = {
  identity(M, value = 1) {
    const src = M.data;
    const rows = M.rows, cols = M.cols, cols_1 = (cols + 1) | 0;
    const len = rows * cols;
    for (let i = 0; i < len; i++) src[i] = 0.0;
    for (let k = 0; k < len; k += cols_1) src[k] = value;
  },

  transpose(At, A) {
    const nrows = A.rows, ncols = A.cols;
    const ad = A.data, atd = At.data;
    for (let i = 0; i < nrows; i++) {
      for (let j = 0; j < ncols; j++) {
        atd[j * nrows + i] = ad[i * ncols + j];
      }
    }
  },

  multiply(C, A, B) {
    const ncols = A.cols, nrows = A.rows, mcols = B.cols;
    const ad = A.data, bd = B.data, cd = C.data;
    for (let i = 0; i < nrows; i++) {
      for (let j = 0; j < mcols; j++) {
        let sum = 0.0;
        for (let k = 0; k < ncols; k++) sum += ad[i * ncols + k] * bd[k * mcols + j];
        cd[i * mcols + j] = sum;
      }
    }
  },

  multiply_ABt(C, A, B) {
    const ncols = A.cols, nrows = A.rows, mrows = B.rows;
    const ad = A.data, bd = B.data, cd = C.data;
    for (let i = 0; i < nrows; i++) {
      for (let j = 0; j < mrows; j++) {
        let sum = 0.0;
        for (let k = 0; k < ncols; k++) sum += ad[i * ncols + k] * bd[j * ncols + k];
        cd[i * mrows + j] = sum;
      }
    }
  },

  multiply_AtB(C, A, B) {
    const ncols = A.cols, nrows = A.rows, mcols = B.cols;
    const ad = A.data, bd = B.data, cd = C.data;
    for (let i = 0; i < ncols; i++) {
      for (let j = 0; j < mcols; j++) {
        let sum = 0.0;
        for (let k = 0; k < nrows; k++) sum += ad[k * ncols + i] * bd[k * mcols + j];
        cd[i * mcols + j] = sum;
      }
    }
  },

  identity_3x3(M, value = 1) {
    const dt = M.data;
    dt[0] = dt[4] = dt[8] = value;
    dt[1] = dt[2] = dt[3] = dt[5] = dt[6] = dt[7] = 0;
  },

  mat3x3_determinant(M) {
    const md = M.data;
    return md[0] * md[4] * md[8] -
           md[0] * md[5] * md[7] -
           md[3] * md[1] * md[8] +
           md[3] * md[2] * md[7] +
           md[6] * md[1] * md[5] -
           md[6] * md[2] * md[4];
  },

  determinant_3x3(M11, M12, M13, M21, M22, M23, M31, M32, M33) {
    return M11 * M22 * M33 - M11 * M23 * M32 -
           M21 * M12 * M33 + M21 * M13 * M32 +
           M31 * M12 * M23 - M31 * M13 * M22;
  }
};

module.exports = { matmath };