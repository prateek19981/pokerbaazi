import { convertNumberToCommasKLC, getMillis, DATE_FORMAT, getFormattedDateInUTC } from '@baazi-games/js-common-utils'

export const transformStatsEventResponse = (event: LeaderboardEventDataType) => {
  return {
    userId: event.user_id,
    groupId: event.leaderboard_group_id,
    leaderboardId: event.leaderboard_id,
    userRank: event.rank,
    paidPlaces: event.paid_places,
    createdAt: event.created_at,
    endDate: event.end_date,
    startDate: event.start_date,
    promotionName: event.promotion_name,
    success: true,
    points: event.points,
    timestamp: event.timestamp,
    startTime: getMillis(getFormattedDateInUTC(event.start_date * 1000, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, false)),
    endTime: getMillis(getFormattedDateInUTC(event.end_date * 1000, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, false))
  }
}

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

export const formatBlinds = (blinds: string | { smallBlind: number; bigBlind: number }[]) => {
  if (blinds?.length) {
    if (typeof blinds === 'string') {
      return blinds
        .split(',')
        .map((blind: string) => {
          const [smallBlind, bigBlind] = blind.split('/')
          return `${convertNumberToCommasKLC(smallBlind, false, false, false, false)}/${convertNumberToCommasKLC(bigBlind, false, false, false, false)}`
        })
        .join(', ')
    } else {
      return blinds
        .map((blind) => {
          const { smallBlind, bigBlind } = blind
          return `${convertNumberToCommasKLC(smallBlind, false, false, false, false)}/${convertNumberToCommasKLC(bigBlind, false, false, false, false)}`
        })
        .join(', ')
    }
  }
  return ''
}
