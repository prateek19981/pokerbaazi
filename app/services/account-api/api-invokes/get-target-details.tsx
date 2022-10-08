import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetTargetDetails implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_TARGET_DETAILS}?${queryString}`, {
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    if (response.data) {
      const {
        milestones = [],
        target_name: targetName,
        from_date: fromDate,
        to_date: toDate,
        total_claims_count: totalClaimsCount,
        total_claimed_prize_amount: totalClaimedPrizeAmount,
        is_expired: isExpired,
        total_coins_earned: totalCoinsEarned,
        total_coins_consumed: totalCoinsConsumed,
      } = response.data

      const targetList = []
      milestones.forEach((claim) => {
        const {
          hands = 0,
          coins = 0,
          milestone_id: milestoneId = 0,
          prizes = {},
          total_claimed_prize_amount: totalClaimedPrizeAmount = 0,
          total_coins_spent: totalCoinsSpent = 0,
          claim_count: claimCount = 0,
          claim_date: claimDate,
        } = claim
        const claimItem = {
          hands,
          coins,
          claimDate,
          milestoneId,
          totalClaimedPrizeAmount,
          totalCoinsSpent,
          claimCount,
          prizeList: [],
        }
        if (prizes?.length) {
          prizes.forEach((item) => {
            const prizeObj = {
              commission: null,
              tournament: null,
              tournamentStartDate: null,
              rcb: null,
              rcc: null,
            }
            prizeObj[item.type] = item.value || null
            if (item?.tournament_start_date) {
              prizeObj.tournamentStartDate = item.tournament_start_date
            }
            if (item?.tournament_name) {
              prizeObj.tournament = item.tournament_name
            }
            claimItem.prizeList.push(prizeObj)
          })
        }
        targetList.push(claimItem)
      })

      return {
        targetList,
        targetName,
        fromDate,
        toDate,
        totalCoinsConsumed,
        totalCoinsEarned,
        isExpired,
        totalClaimsCount,
        totalClaimedPrizeAmount,
        stakes: response.data.stakes?.map((stake) => ({
          smallBlind: stake.small_blind,
          bigBlind: stake.big_blind,
        })) || [],
        gameTypes: response.data.game_types?.map((stake) => ({
          miniGamesTypeId: stake.minigames_type_id,
          miniGamesTypeName: stake.minigames_type_name,
        })) || [],
        tournamentTypes: response.data.tournament_types?.map((stake) => ({
          tournamentTypeId: stake.tournament_type_id,
          tournamentTypeName: stake.tournament_type_name,
        })) || [],
        isAllStakesIncluded: response.data.is_all_stakes_included || false
      }
    }
    return {}
  }
}
