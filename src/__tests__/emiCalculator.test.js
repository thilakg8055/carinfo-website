import { describe, it, expect } from "vitest"
import { calculateEMI } from "../utils/emiCalculator"

describe("EMI Calculator", () => {
  it("should calculate EMI correctly", () => {
    const principal = 1000000
    const annualRate = 9.5
    const months = 60
    const emi = calculateEMI(principal, annualRate, months)

    // Expected EMI should be around 20,000-21,000
    expect(emi).toBeGreaterThan(19000)
    expect(emi).toBeLessThan(22000)
  })

  it("should return 0 for zero principal", () => {
    const emi = calculateEMI(0, 9.5, 60)
    expect(emi).toBe(0)
  })

  it("should handle zero interest rate", () => {
    const principal = 1000000
    const emi = calculateEMI(principal, 0, 60)
    const expected = principal / 60
    expect(emi).toEqual(expected)
  })
})
