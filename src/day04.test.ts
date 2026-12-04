import { describe, expect, it } from "bun:test"

const day = "day04"

const example1 = `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`

const example2 = `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`

function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .filter((x) => !!x)
}

function part1(data: string[]) {
  function getPatterns(options: string[], depth: number): string[] {
    if (depth === 0) return [""]
    return options
      .map(o => getPatterns(options, depth - 1).map(other => other + o))
      .flat()
  }

  const results = data.map(line => {
    const letters = [...new Set(line.split(""))].filter(l => l !== "?")

    if (letters.length === 0) {
      return 1
    }

    for (let i = 1; i < line.length; i++) {
      const options = letters.map(l => `[?${l}]`)
      const patterns = getPatterns(options, i)
      const paddingNeeded = i - (line.length % i)
      const toMatch = line + "?".repeat(paddingNeeded)

      for (const pattern of patterns) {
        if (new RegExp(`^(?:${pattern})+$`).test(toMatch)) {
          // console.log(toMatch, 'matches', pattern, 'so', i)
          return i
        }
      }
    }

    return line.length
  })

  return results.reduce((a, b) => a + b, 0)
}

function part2(data: string[]) {
  const line = data.join("")
  for (let i = 10; i < line.length; i++) {

    let isLengthPossible = true

    for (let j = 0; j < i; j++) {

      let letter = null

      for (let p = j; p < line.length; p += i) {

        if (line[p] === "?") continue
        if (letter === null) letter = line[p]
        if (line[p] === letter) continue
        
        isLengthPossible = false
        break

      }

      if (!isLengthPossible) break
    }

    if (isLengthPossible) return i
  }

  return -1
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text()

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1))
    expect(result).toEqual(16)
  })

  // it("should solve part 1", () => {
  //   const result = part1(parseInput(input))
  //   expect(result).toEqual(7936)
  // }, 100_000)

  it("should solve part 2 (example 2)", () => {
    const result = part2(parseInput(example2))
    expect(result).toEqual(16)
  })

  it("should solve part 2", () => {
    const result = part2(parseInput(input))
    expect(result).toEqual(-1)
  })
})