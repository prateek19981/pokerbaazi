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
        target_name: targetName,
        from_date: fromDate,
        to_date: toDate,
        total_claims_count: totalClaimsCount,
        total_claimed_prize_amount: totalClaimedPrizeAmount,
        is_expired: isExpired,
        total_coins_earned: totalCoinsEarned,
        total_coins_consumed: totalCoinsConsumed,
      } = response.data

      const milestones = []
      response.data.milestones.forEach((milestoneItem) => {
        const milestone = {
          hands: milestoneItem.hands || 0,
          coins: milestoneItem.coins || 0,
          claimDate: milestoneItem.claim_date,
          milestoneId: milestoneItem.milestone_id,
          totalClaimedPrizeAmount: milestoneItem.total_claimed_prize_amount || 0,
          totalCoinsSpent: milestoneItem.total_coins_spent || 0,
          claimCount: milestoneItem.claim_count || 0,
          isMultiClaimAllowed: milestoneItem.is_multi_claim_allowed,
          isClaimable: milestoneItem.is_claimable,
          prizes: [],
        }
        milestoneItem.prizes?.forEach((prize) => {
          milestone.prizes.push({
            type: prize.type,
            value: prize.value,
            tournamentName: prize.tournament_name,
            tournamentStartDate: prize.tournament_start_date,
            refundType: prize.refund_type,
            refundReason: prize.refund_reason
          })
        })
        milestones.push(milestone)
      })

      return {
        milestones,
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
