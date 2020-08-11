import { toRound } from './number'

export const getMoneyValue = (value, afterDot = 2) => {
  if (typeof value !== 'number') {
    return 0
  }
  const isThousands = value >= 1000

  const v = isThousands
    ? toRound(value / 1000, 1)
    : toRound(value, afterDot)
  const c = isThousands ? 'K' : 'L'

  return `${v}${c}`
}
