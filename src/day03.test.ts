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
    .map(i => ({ x: i.x, y: i.y }))
}

function getRectangles(data: {x: number, y: number}[]) {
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

function part1(data: {x: number, y: number}[]) {
  return getRectangles(data).filter(r => r.pair1.top.x - r.pair2.bot.x === r.pair1.top.y - r.pair2.bot.y).length
}

type Point = { x: number, y: number }

function getDistance(p1: Point, p2: Point) {
  return Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y)
}

function part2(data: {x: number, y: number}[]) {
  const pairs = data
    .map(top => data
      .filter(bot => top.x >= bot.x && bot.y > top.y)
      .map(bot => ({ top, bot, distance: getDistance(top, bot) }))
    )
    .flat()
    .filter(i => i.top !== i.bot)
    .toSorted((p1, p2) => p1.distance - p2.distance)
  
  let answer = 0

  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      const p1 = pairs[i]!;
      const p2 = pairs[j]!;
      if (p1.distance < p2.distance) break
      if (p1.distance !== getDistance(p1.top, p2.top)) continue
      if (p1.distance !== getDistance(p1.bot, p2.bot)) continue
      if (getDistance(p1.top, p2.bot) !== getDistance(p1.bot, p2.top)) continue // diagonals must match      
      answer++
    }
  }

  return answer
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
    expect(result).toEqual(285)
  })

  it.each([`
    #...#
    .....
    .....
    .....
    #...#
    `,`
    .#...
    ....#
    .....
    #....
    ...#.
    `,`
    ..#..
    .....
    #...#
    .....
    ..#..
    `,`
    ....#..
    .......
    #......
    .......
    ......#
    .......
    ..#....
  `])("should solve part 2 (example set 4)", (data) => {
    const result = part2(parseInput(data))
    expect(result).toEqual(1)
  })

  it.each([`
    #..#..#
    .......
    .......
    #..#..#
    .......
    .......
    #..#..#
    `,`
    ..#....
    ....#..
    .#....#
    ...#...
    #....#.
    ..#....
    ....#..
  `])("should solve part 2 (example set 4)", (data) => {
    const result = part2(parseInput(data))
    expect(result).toEqual(6)
  })

  it("should solve part 2 (example set 5)", () => {
    const result = part2(parseInput(`
      #.###
      .##.#
      ##.##
      .#.#.
      .##.#
    `))
    expect(result).toEqual(5)
  })

  it("should solve part 2", () => {
    const result = part2(parseInput(input))
    expect(result).toEqual(912)
  })
})