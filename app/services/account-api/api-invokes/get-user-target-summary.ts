import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetUserTargetSummary implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.GET_USER_TARGET_SUMMARY, {
      transformResponse: this.transformResponse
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

    const tempData = {
        activeTargets: data.active_targets.map( (target) => {
            return{
                targetId: target.target_id,
                targetName: target.target_name,
                expireOn: target.expire_on,
                totalCoinsEarned: target.total_coins_earned,
                totalCoinsConsumed: target.total_coins_consumed,
                milestones: target.milestones.map(milestone => {
                    return {
                        milestoneId: milestone.milestone_id,
                        coins: milestone.coins,
                        prizes : milestone.prizes.map(item => {
                          return {
                            type: item.type,
                            value: item.value,
                            tournamentName: item.tournament_name,
                            startDate: item.start_date
                          }
                        })
                    }
                })
            }
        }),
        totalWinningAmount: data.lifetime_claim_prize_amount || 0,
        totalTicketsAmount: data.lifetime_ticket_amount || 0,
        totalRccAmount: data.lifetime_rcc_claim_amount || 0,
        totalRcbAmount: data.lifetime_rcb_claim_amount || 0,
        totalCashAmount: data.lifetime_commission_claim_amount || 0,
        hasExpiredTargets: data.has_expired_targets || false
    }
    return tempData;
  }
}
