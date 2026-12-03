import { describe, expect, it } from "bun:test"

const day = "day03"


function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .map((x) => x.trim())
    .filter((x) => !!x)
    .map((line, y) => line.split("").map((char, x) => ({x, y, char})))
    .flat()
    .filter(i => i.char === "#")    
}

function getRectangles(data: {x: number, y: number, char: string}[]) {
  const pairs = data
    .map(top => data
      .filter(bot => bot.x === top.x && bot.y > top.y)
      .map(bot => ({ x: top.x, top, bot }))
    )
    .flat()
  
  return pairs.map(pair1 => pairs.filter(pair2 => 
      pair1.x < pair2.x
      && pair1.top.y === pair2.top.y
      && pair1.bot.y === pair2.bot.y
    ).map(pair2 => ({ pair1, pair2 }))
    .flat()
  ).flat()
}

function part1(data: {x: number, y: number, char: string}[]) {
  return getRectangles(data).filter(r => r.pair1.top.x - r.pair2.bot.x === r.pair1.top.y - r.pair2.bot.y).length
}

function part2(data: {x: number, y: number, char: string}[]) {
  return getRectangles(data).length
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text()

  it.each([`
    #...#
    .....
    .....
    .....
    #...#
    `,`
    .#..#
    .....
    .....
    .#..#
    .....
    `,`
    .....
    .....
    .##..
    .##..
    .....
    `,`
    #.###
    .##.#
    ##.##
    .#.#.
    .##.#
  `])("should solve part 1 (example set 1)", (data) => {
    const result = part1(parseInput(data))
    expect(result).toEqual(1)
  })

  it.each([`
    #..#
    .##.
    .##.
    #..#
    `,`
    #...#
    .....
    ..#.#
    .....
    #.#.#
    `,`
    #...#..
    .......
    ..#...#
    .......
    #...#..
    .......
    ..#...#
    `,`
    .##..
    .##.#
    .....
    #.##.
    ..##.
  `])("should solve part 1 (example set 2)", (data) => {
    const result = part1(parseInput(data))
    expect(result).toEqual(2)
  })

  it.each([`
    #.#.#
    .....
    #.#.#
    .....
    #.#.#
  `])("should solve part 1 (example set 3)", (data) => {
    const result = part1(parseInput(data))
    expect(result).toEqual(5)
  })

  it.each([`
    #####
    #####
    #####
    #####
    #####
  `])("should solve part 1 (example set 3)", (data) => {
    const result = part1(parseInput(data))
    expect(result).toEqual(30)
  })

  it("should solve part 1", () => {
    const result = part1(parseInput(input))
    expect(result).toEqual(-1)
  })

  // it("should solve part 2 (example 1)", () => {
  //   const result = part2(parseInput(example1))
  //   expect(result).toEqual(-1)
  // })

  it("should solve part 2", () => {
    const result = part2(parseInput(input))
    expect(result).toEqual(-1)
  })
})