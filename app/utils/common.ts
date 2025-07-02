import { TOURNAMENT_PRIZE_TYPE } from '@baazi-games/connector-services'
import { convertNumberToCommasKLC } from '@services'

const SYMBOLMAP = {
  [TOURNAMENT_PRIZE_TYPE.POINTS]: {
    symbol: '(pts)',
    image: '',
    isRtl: true
  },
  [TOURNAMENT_PRIZE_TYPE.MONEY]: {
    symbol: '₹',
    image: '',
    isRtl: false
  }
}

export const getPercentage = (value: number, baseValue: number): number => {
  value = Number(value || 0) || 0
  baseValue = Number(baseValue || 1) || 1
  return Math.round((value / baseValue) * 100)
}

export const getFormattedPrize = (prize: number | string = 0,
  symbol: TOURNAMENT_PRIZE_TYPE = TOURNAMENT_PRIZE_TYPE.MONEY,
  forceComma: boolean = false,
  forceRound = false,
  allowTrailingZeros = true): string => {
  // if forceComma is TRUE 10000 will be 10,000 but bigger amount 100000 will be 1L
  if (SYMBOLMAP[symbol].isRtl) {
    return `${convertNumberToCommasKLC(prize, true, forceComma, forceRound, allowTrailingZeros)} ${SYMBOLMAP[symbol].symbol}`
  }
  return `${SYMBOLMAP[symbol].symbol}${convertNumberToCommasKLC(prize, true, forceComma, forceRound, allowTrailingZeros)}`
}

export const getUniqueArrayByKey = (arr: Array<any>, key: keyof any): Array<any> => {
  const uniqueMap = new Map<any, any>()
  for (const item of arr) {
    if (!uniqueMap.has(item[key])) {
      uniqueMap.set(item[key], item)
    }
  }
  return Array.from(uniqueMap.values())
}