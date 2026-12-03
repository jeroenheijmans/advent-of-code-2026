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

function part2(data: {x: number, y: number}[]) {
  const pairs = data
    .map(top => data
      .filter(bot => top.x >= bot.x && bot.y > top.y)
      .map(bot => ({ top, bot, dist: Math.abs(top.x - bot.x) + Math.abs(bot.y - top.y) }))
    )
    .flat()
    .filter(i => i.top !== i.bot)
    .toSorted((p1, p2) => {
      if (p1.top.y > p2.top.y) return 1
      if (p1.top.x > p2.top.x) return 1
      if (p1.top.y < p2.top.y) return -1
      if (p1.top.x < p2.top.x) return -1
      return 0
    })
  
  let answer = 0

  console.log(pairs.length);
  for (let i = 0; i < pairs.length; i++) {
    if (i % 10000 === 0) console.log(i)
    for (let j = i + 1; j < pairs.length; j++) {
      const p1 = pairs[i]!;
      const p2 = pairs[j]!;
      if (p1.dist !== p2.dist) continue
      if (p1.top === p2.top || p1.top === p2.bot || p1.bot === p2.top || p1.bot === p2.bot) continue

      const dist1 = Math.abs(p1.top.x - p2.top.x) + Math.abs(p1.top.y - p2.top.y)
      if (p1.dist !== dist1) continue
      
      const dist2 = Math.abs(p1.bot.x - p2.bot.x) + Math.abs(p1.bot.y - p2.bot.y)
      if (p1.dist !== dist2) continue

      const diag1 = Math.abs(p1.top.x - p2.bot.x) + Math.abs(p1.top.y - p2.bot.y)
      const diag2 = Math.abs(p1.bot.x - p2.top.x) + Math.abs(p1.bot.y - p2.top.y)
      if (diag1 !== diag2) continue
      
      // const fn = p => `${p.x};${p.y}`
      // console.log(`${fn(p1.top)} - ${fn(p1.bot)}  vs  ${fn(p2.top)} - ${fn(p2.bot)}`)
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

  // it.each([`
  //   #...#
  //   .....
  //   .....
  //   .....
  //   #...#
  //   `,`
  //   .#...
  //   ....#
  //   .....
  //   #....
  //   ...#.
  //   `,`
  //   ..#..
  //   .....
  //   #...#
  //   .....
  //   ..#..
  //   `,`
  //   ....#..
  //   .......
  //   #......
  //   .......
  //   ......#
  //   .......
  //   ..#....
  // `])("should solve part 2 (example set 4)", (data) => {
  //   const result = part2(parseInput(data))
  //   expect(result).toEqual(1)
  // })

  // it.each([`
  //   #..#..#
  //   .......
  //   .......
  //   #..#..#
  //   .......
  //   .......
  //   #..#..#
  //   `,`
  //   ..#....
  //   ....#..
  //   .#....#
  //   ...#...
  //   #....#.
  //   ..#....
  //   ....#..
  // `])("should solve part 2 (example set 4)", (data) => {
  //   const result = part2(parseInput(data))
  //   expect(result).toEqual(6)
  // })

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
    expect(result).toEqual(-1)
  })
})