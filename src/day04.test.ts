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

function getPatternLength(line: string) {
  for (let i = 1; i < line.length; i++) {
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

  return line.length
}

function part1(data: string[]) {
  return data
    .map(line => getPatternLength(line))
    .reduce((a, b) => a + b, 0)
}

function part2(data: string[]) {
  return getPatternLength(data.join(""))
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text()

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1))
    expect(result).toEqual(16)
  })

  it("should solve part 1", () => {
    const result = part1(parseInput(input))
    expect(result).toEqual(7936)
  })

  it("should solve part 2 (example 2)", () => {
    const result = part2(parseInput(example2))
    expect(result).toEqual(16)
  })

  it("should solve part 2", () => {
    const result = part2(parseInput(input))
    expect(result).toEqual(1532)
  })
})