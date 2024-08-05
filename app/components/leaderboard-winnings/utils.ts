import { convertNumberToCommasKLC, getMillis } from "@baazi-games/js-common-utils"

export const formatPrizePool = (amount) => {
  return convertNumberToCommasKLC(amount, true, false, false, false).toString().replace('Cr', ' Crore').replace('L', ' Lac')
}

export const getLeaderboardEndsIn = (date) => {
  const timeInMillis = getMillis(date)
  if (timeInMillis === 'Invalid date') {
    return ''
  }
  const millisRemaining = timeInMillis - Date.now()
  const seconds = millisRemaining / 1000
  if (millisRemaining > 0) {
    const d = Math.floor(seconds / (3600 * 24))
    const h = Math.floor((seconds % (3600 * 24)) / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = Math.floor(seconds % 60)

    if (d > 0) {
      return `${d} day${d > 1 ? 's' : ''}`
    }
    if (h > 0) {
      return `${h}H ${m}M`
    }
    if (m > 0) {
      return `${m}M ${s}S`
    }
    return `${s}S`
  }
  return ''
}
