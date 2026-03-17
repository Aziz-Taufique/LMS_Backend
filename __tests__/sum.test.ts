import { describe, expect, test } from "@jest/globals"
import sum from "../maths/maths.ts"


describe("sum modules", () => {
    test("adds 1 + 2 equals to 3", () => {
        expect(sum(1, 2)).toBe(3)
    })
})
