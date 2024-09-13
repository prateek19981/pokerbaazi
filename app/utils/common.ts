export const getPercentage = (value: number, baseValue: number): number => {
  value = Number(value || 0) || 0
  baseValue = Number(baseValue || 1) || 1
  return Math.round((value / baseValue) * 100)
}
