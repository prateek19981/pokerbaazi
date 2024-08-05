import { DATE_FORMAT, getFormattedDateInUTC, getMillis } from '@baazi-games/js-common-utils'

export const transformStatsEventResponse = (event: LeaderboardEventDataType) => {
  return {
    userId: event.user_id,
    groupId : event.leaderboard_group_id,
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
    startTime : getMillis(getFormattedDateInUTC(event.start_date * 1000, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, false)),
    endTime : getMillis(getFormattedDateInUTC(event.end_date * 1000, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, false))
  }
}
