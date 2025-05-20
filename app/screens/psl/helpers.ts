export const customClampNumWorklet = (value: number, min: number, max: number): number => {
  'worklet'
  return Math.min(Math.max(value, min), max)
}
