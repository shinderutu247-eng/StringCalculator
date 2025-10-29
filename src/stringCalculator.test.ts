import { describe, it, expect } from 'vitest'
import { calculateStringSum } from './stringCalculator'

describe('String Calculator', () => {
  it('should return 0 for an empty string', () => {
    const { result, error } = calculateStringSum('')
    expect(result).toBe(0)
    expect(error).toBe('')
  })

  it('should return number for single input', () => {
    const { result, error } = calculateStringSum('5')
    expect(result).toBe(5)
    expect(error).toBe('')
  })

  it('should return sum for two numbers', () => {
    const { result, error } = calculateStringSum('1,2')
    expect(result).toBe(3)
    expect(error).toBe('')
  })

  it('should handle newline as delimiter', () => {
    const { result, error } = calculateStringSum('1\n2,3')
    expect(result).toBe(6)
    expect(error).toBe('')
  })
})
