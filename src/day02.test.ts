import { describe, expect, it } from "bun:test";

const day = "day02";

const pattern = `roygbv`;
const example1 = `roygbv`;
const example2 = `vbgyor`;
const example3 = `vvvvvv`;

function parseInput(input: string) {
  return input
    .trim();
}

function part1(data: string) {
  let answer = 0, position = 0;

  for (let i = 0; i < 1; i++) {
    data.split("").forEach(letter => {
      let targetPosition = pattern.indexOf(letter, position + 1);
      if (targetPosition < 0) targetPosition = pattern.indexOf(letter, 0);
      answer += targetPosition > position ? (targetPosition - position) : ((pattern.length - position) + targetPosition);
      position = targetPosition;
    });
  }

  return answer;
}

function part2(data: string) {
  let answer = 0;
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

  // it("should solve part 2 (example 1)", () => {
  //   const result = part2(parseInput(example1));
  //   expect(result).toEqual(-1);
  // });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(-1);
  });
});