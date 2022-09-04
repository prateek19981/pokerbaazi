import { getQueryString } from '@utils'

import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { API_PATH, API_OK } from '../network/api-constants'

// FIXME: Move caching to store level
const cache = {}
const CACHE_AGE = 10 * 60 * 1000

export class GetLeaderboard implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: any): Promise<APIResult> {
    const { gameId, gameBigBlind } = params
    const cachedData = cache[`${params.leaderboard_type}-${gameId}-${gameBigBlind}`]
    if (cachedData) {
      if (Date.now() - cachedData.cachedTime < CACHE_AGE) {
        return { kind: cachedData.kind, msg: cachedData.msg }
      }
    }
    const queryString = getQueryString(params)
    const apiPath = params.leaderboard_type === 'cash' ? API_PATH.RETRIEVE_LEADERBOARD_V2 : API_PATH.RETRIEVE_LEADERBOARD
    const result = await ApiService.getInstance().get(`${apiPath}?${queryString}`, {
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    cache[`${params.leaderboard_type}-${gameId}-${gameBigBlind}`] = { kind: 'ok', msg: data, cachedTime: Date.now() }

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  formatLeaderGroupData = (leaderGroup) => {
    return leaderGroup.map((item) => {
      const filterTypeCondition = {
        id: item.id,
        name: item.name,
        description: item.desc,
        startDate: item.start_date,
        endDate: item.end_date,
        filterType: item.filter_type,
        paidPlaces: item.paid_places,
        prizePool: item.prize_pool,
        pointCriteria: item.point_criteria,
        gameType: item.game_type || null,
        isActive: item.is_active,
        startTime: item.start_time,
        endTime: item.end_time,
        isPodium: item.is_podium,
        promotionLink: item.promotion_link,
        updatedLbDate: item.update_leaderboard_start_date,
        userData: item?.user,
        stakesGroup: item?.stakes_group,
        imageUrl: item?.icons?.['3x'],
      }
      let leaderboards = []
      if (item.leaderboards) {
        leaderboards = item.leaderboards.map((leaderboardsItem) => {
          return {
            id: leaderboardsItem.id,
            name: leaderboardsItem.name,
            startDate: leaderboardsItem.start_date,
            endDate: leaderboardsItem.end_date,
          }
        })
      }
      let intervals = []
      if (item.intervals) {
        intervals = item.intervals.map((intervalsItem) => {
          return {
            startTime: intervalsItem.start_time,
            endTime: intervalsItem.end_time,
          }
        })
      }

      return { ...filterTypeCondition, leaderboards, intervals }
    })
  }

  transformResponse = (result) => {
    if (result?.status === 'fail') return result
    const { data = {} } = result?.response || {}
    if (data.type === 'tournament') {
      const leaderboardList = this.formatLeaderGroupData(data.leaderboard_group)
      return { leaderboardList }
    } else {
      let totalPromotionWinnings = 0
      const leaderboardList = data.promotions.map((item) => {
        totalPromotionWinnings += item?.total_promotion_winnings || 0
        return {
          promotionName: item.promotion_name,
          promotionType: item.promotion_type,
          promotionStartDate: item.promotion_start_date,
          promotionEndDate: item.promotion_end_date,
          promotionInfo: item.promotion_info,
          promotionDesc: item.promotion_desc,
          promotionPrizePool: item.promotion_prize_pool,
          promotionIcon: item.promotion_icons['3x'],
          promotionUrls: item.promotion_urls.app,
          leaderboardGroup: this.formatLeaderGroupData(item.leaderboard_group),
          recentWinnings: item.recent_winnings?.start_date ? item.recent_winnings : null,
        }
      })
      return { leaderboardList, totalPromotionWinnings }
    }
  }
}
