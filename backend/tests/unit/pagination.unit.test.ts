import { getTotalPages } from "../../src/shared/utils/pagination";

describe("pagination utils", () => {
  it("calculates totalPages correctly", () => {
    expect(getTotalPages(0, 5)).toBe(1);
    expect(getTotalPages(1, 5)).toBe(1);
    expect(getTotalPages(5, 5)).toBe(1);
    expect(getTotalPages(6, 5)).toBe(2);
    expect(getTotalPages(23, 5)).toBe(5);
  });
});
