import { describe, expect, it } from "bun:test";

const day = "day02";

const pattern = `roygbv`;
const letters = `roygbv`.split("");
const example1 = `roygbv`;
const example2 = `vbgyor`;
const example3 = `vvvvvv`;
const example4 = `rybryb`;
const example5 = `vrvbvg`;
const example6 = `groovyyoyo`;
const example7 = `roygbvroygbvroygbv`;

function parseInput(input: string) {
  return input
    .trim();
}

type Color = "r"|"o"|"y"|"g"|"b"|"v";

function getTarget(position: number, letter: Color) {
  let targetPosition = pattern.indexOf(letter, position + 1);
  if (targetPosition < 0) targetPosition = pattern.indexOf(letter, 0);
  const distance = targetPosition > position ? (targetPosition - position) : ((pattern.length - position) + targetPosition);
  return {distance, targetPosition, letter};
}

function part1(data: string) {
  let answer = 0, position = 0;

  data.split("").forEach(letter => {
    const {distance, targetPosition} = getTarget(position, letter);
    answer += distance;
    position = targetPosition;
  });

  return answer;
}

function part2(data: string) {
  let answer = 0, position = 0;

  const counts = {
    r: (data.match(/r/g) || []).length,
    o: (data.match(/o/g) || []).length,
    y: (data.match(/y/g) || []).length,
    g: (data.match(/g/g) || []).length,
    b: (data.match(/b/g) || []).length,
    v: (data.match(/v/g) || []).length,
  }

  while (true) {
    const options = Object.entries(counts).filter(e => e[1] > 0).map(e => e[0]).map(l => getTarget(position, l as Color));
    if (options.length === 0) break;
    const best = options.toSorted((a, b) => a.distance - b.distance).at(-1)!;

    counts[best.letter]--;
    answer += best.distance;
    position = best.targetPosition;
  };

  return answer;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1));
    expect(result).toEqual(11);
  });

  it("should solve part 1 (example 2)", () => {
    const result = part1(parseInput(example2));
    expect(result).toEqual(30);
  });

  it("should solve part 1 (example 3)", () => {
    const result = part1(parseInput(example3));
    expect(result).toEqual(35);
  });

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(3384);
  });

  it("should solve part 2 (example 4)", () => {
    const result = part2(parseInput(example4));
    expect(result).toEqual(32);
  });

  it("should solve part 2 (example 5)", () => {
    const result = part2(parseInput(example5));
    expect(result).toEqual(33);
  });

  it("should solve part 2 (example 6)", () => {
    const result = part2(parseInput(example6));
    expect(result).toEqual(55);
  });

  it("should solve part 2 (example 7)", () => {
    const result = part2(parseInput(example7));
    expect(result).toEqual(103);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(5587);
  });
});