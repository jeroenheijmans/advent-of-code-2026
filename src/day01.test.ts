import { describe, expect, it } from "bun:test";

const day = "day01";

const example1 = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .filter((x) => !!x)
    .map(Number)
    .reduce((current, next) => {
      current.set(next, (current.get(next) ?? 0) + 1);
      return current;
    }, new Map<number, number>());
}

function part1(data: Map<number, number>) {
  let ordered = [...data].toSorted((a, b) => b[1] - a[1]);
  return ordered[0]![0] * ordered[1]![0] * ordered[2]![0];
}

function part2(data: Map<number, number>) {
  let ordered = [...data].toSorted((a, b) => a[1] - b[1]);
  return ordered[0]![0] * ordered[1]![0] * ordered[2]![0];
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1));
    expect(result).toEqual(186276);
  });

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(126865256);
  });

  it("should solve part 2 (example 1)", () => {
    const result = part2(parseInput(example1));
    expect(result).toEqual(193050);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(22929900);
  });
});