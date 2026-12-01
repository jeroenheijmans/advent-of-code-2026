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
    .map((x) => parseInt(x));
}

function part1(data: number[]) {
  let answer = 0;

  
  let map = data.reduce((current, next) => {
    current[next] = current[next] || 0;
    current[next]++;
    return current;
  }, { } as [number: number]);

  let ordered = Object.entries(map).toSorted((a, b) => a[1] - b[1]).toReversed();

  return ordered[0][0] * ordered[1][0] * ordered[2][0];
}

function part2(data: any) {
  let answer = 0;


  return answer;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1));
    expect(result).toEqual(186276);
  });

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(-1);
  });

  // it("should solve part 2 (example 1)", () => {
  //   const result = part2(parseInput(example1));
  //   expect(result).toEqual(-1);
  // });

  // it("should solve part 2", () => {
  //   const result = part2(parseInput(input));
  //   expect(result).toEqual(-1);
  // });
});