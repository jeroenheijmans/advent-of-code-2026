import { describe, expect, it } from "bun:test"

const day = "day05"

const example1 = `[9] [*9] [/2] [1->9] [oct] [bksp]`

function parseInput(input: string) {
  return input
    .trim()
    .split(" ")
}

function solveFor(data: string[], searchDepth: number) {
  const options = data.map(txt => {
    if (txt === "[bksp]") return (s: string) => Math.trunc(parseInt(s) / 10).toString()
    if (txt === "[oct]") return (s: string) => parseInt(s).toString(8)
    const inner = txt.replaceAll("[", "").replaceAll("]", "")
    if (/^\d$/.test(inner)) return (s: string) => s === "0" ? inner : s + inner
    if (inner.startsWith("*")) return (s: string) => (parseInt(s) * parseInt(inner[1]!)).toString()
    if (inner.startsWith("/")) return (s: string) => Math.trunc(parseInt(s) / parseInt(inner[1]!)).toString()
    if (/->/.test(inner)) return (s: string) => s.replaceAll(inner[0]!, inner[3]!)
    return (_: string) => { throw new Error("Unknown method") }
  })

  const memoMap = Array.from({ length: searchDepth + 1 }, () => ({} as Record<string, Set<string>>))
  function getNumbers(current: string, depth: number): Set<string> {
    if (depth === 0) return new Set([current]);
    if (!memoMap[depth]![current]) {
      const results = options
        .map(btn => [...getNumbers(btn(current), depth - 1)])
        .flat()
      memoMap[depth]![current] = new Set(results)
    }

    return memoMap[depth]![current]!
  }

  return [...new Set(getNumbers("0", searchDepth))]
    .map(Number)
    .reduce((a, b) => a + b, 0)
}

function part1(data: string[]) {
  return solveFor(data, 3)
}

function part2(data: string[], searchDepth: number) {
  // Max searchDepth is a hack here, found by trial and error
  // Only luck that it still performs on my machine, optimization needed

  const options = data.map(txt => {
    if (txt === "[bksp]") return (s: string) => Math.trunc(parseInt(s) / 10).toString()
    if (txt === "[oct]") return (s: string) => parseInt(s).toString(8)
    const inner = txt.replaceAll("[", "").replaceAll("]", "")
    if (/^\d$/.test(inner)) return (s: string) => s === "0" ? inner : s + inner
    if (inner.startsWith("*")) return (s: string) => (parseInt(s) * parseInt(inner[1]!)).toString()
    if (inner.startsWith("/")) return (s: string) => Math.trunc(parseInt(s) / parseInt(inner[1]!)).toString()
    if (/->/.test(inner)) return (s: string) => s.replaceAll(inner[0]!, inner[3]!)
    return (_: string) => { throw new Error("Unknown method") }
  })

  const memoMap = Array.from({ length: searchDepth + 1 }, () => ({} as Record<string, Set<string>>))
  const deadEnds = new Map<string, Set<number>>()
  function getNumbers(current: string, depth: number): Set<string> {
    if (depth === 0) return new Set([current]);
    if (deadEnds.has(current) && deadEnds.get(current)?.size === options.length) return new Set()
    if (!memoMap[depth]![current]) {
      const results = options
        .map((btn, idx) => {
          const next = btn(current)
          if (deadEnds.has(current) && deadEnds.get(current)?.has(idx)) return []
          if (next.length > 4) {
            if (!deadEnds.has(current)) deadEnds.set(current, new Set())
              deadEnds.get(current)?.add(idx)
            return [current]
          }
          return [...getNumbers(next, depth - 1)]
        })
        .flat()
      memoMap[depth]![current] = new Set(results)
    }

    return memoMap[depth]![current]!
  }

  return [...new Set(getNumbers("0", searchDepth))]
    .map(Number)
    .reduce((a, b) => a + b, 0)
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text()

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1))
    expect(result).toEqual(4268)
  })

  it("should solve part 1", () => {
    const result = part1(parseInput(input))
    expect(result).toEqual(18787)
  })

  it("should solve part 2 (example 1)", () => {
    const result = part2(parseInput(example1), 15)
    expect(result).toEqual(35332647)
  }, 60_000)

  it("should solve part 2", () => {
    const result = part2(parseInput(input), 12)
    expect(result).toEqual(41068008)
  }, 60_000)
})