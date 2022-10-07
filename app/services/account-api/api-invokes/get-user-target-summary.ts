import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class GetUserTargetSummary implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.GET_USER_TARGET_SUMMARY, {
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response

    return {
      activeTargets: data.active_targets.map((target) => {
        return {
          targetId: target.target_id,
          targetName: target.target_name,
          expireOn: target.expire_on,
          totalCoinsEarned: target.total_coins_earned,
          totalCoinsConsumed: target.total_coins_consumed,
          isAllStakesIncluded: target.is_all_stakes_included,
          milestones: target.milestones?.map((milestone) => ({
            milestoneId: milestone.milestone_id,
            coins: milestone.coins,
            prizes: milestone.prizes.map((item) => ({
              type: item.type,
              value: item.value,
              tournamentName: item.tournament_name,
              startDate: item.start_date,
            })),
          })) || [],
          stakes: target.stakes?.map((stake) => ({
            smallBlind: stake.small_blind,
            bigBlind: stake.big_blind
          })) || [],
          gameTypes: target.game_types?.map((stake) => ({
            miniGamesTypeId: stake.minigames_type_id,
            miniGamesTypeName: stake.minigames_type_name
          })) || [],
          tournamentTypes: target.tournament_types?.map((stake) => ({
            tournamentTypeId: stake.tournament_type_id,
            tournamentTypeName: stake.tournament_type_name
          })) || []

        }
      }),
      totalWinningAmount: data.lifetime_claim_prize_amount || 0,
      totalTicketsAmount: data.lifetime_ticket_amount || 0,
      totalRccAmount: data.lifetime_rcc_claim_amount || 0,
      totalRcbAmount: data.lifetime_rcb_claim_amount || 0,
      totalCashAmount: data.lifetime_commission_claim_amount || 0,
      hasExpiredTargets: data.has_expired_targets || false,
    }
  }
}
