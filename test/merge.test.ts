import { merge } from "../src/merge";

describe("merge()", () => {
  test("merges three collections into one ascending array", () => {
    const a = [1, 4, 10];
    const b = [2, 3, 11];
    const c = [20, 9, 8, 0];
    expect(merge(a, b, c)).toEqual([0, 1, 2, 3, 4, 8, 9, 10, 11, 20]);
  });

  test("handles empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [1, 2], [])).toEqual([1, 2]);
    expect(merge([], [], [5, 3, 1])).toEqual([1, 3, 5]);
  });

  test("handles duplicates correctly", () => {
    const a = [1, 2, 2, 5];
    const b = [2, 2, 3];
    const c = [5, 2, 2, 0];
    expect(merge(a, b, c)).toEqual([0, 1, 2, 2, 2, 2, 2, 2, 3, 5, 5]);
  });

  test("handles negative numbers", () => {
    const a = [-10, -5, 0];
    const b = [-6, -6, 2];
    const c = [9, 1, -1, -7];
    expect(merge(a, b, c)).toEqual([-10, -7, -6, -6, -5, -1, 0, 1, 2, 9]);
  });
});
