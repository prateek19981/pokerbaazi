import { toRound } from './number'

const CurrencyUnits = [
  { unit: 'L', limit: 100000 },
  { unit: 'K', limit: 1000 }
]

export const getMoneyValue = (value, afterDot = 2) => {
  if (typeof value !== 'number') return 0
  for (let i = 0; i < CurrencyUnits.length; i++) {
    if (value >= CurrencyUnits[i].limit) {
      return toRound(value / CurrencyUnits[i].limit, afterDot) + CurrencyUnits[i].unit
    }
  }
  return value
}
