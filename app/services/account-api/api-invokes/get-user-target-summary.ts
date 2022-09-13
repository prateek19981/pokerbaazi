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
    //   const { data } = response
    const data = {
        "active_targets": [
            {
                "target_id": 31,
                "target_name": "testing4",
                "milestones": [
                    {
                        "milestone_id": 1,
                        "coins": 100,
                        "prizes": {
                            "rcb": 100,
                            "tournament": "TEST RECURRENCE 2022 REBUY and ADD ON"
                        }
                    },
                    {
                        "milestone_id": 2,
                        "coins": 200,
                        "prizes": {
                            "rcc": 100,
                            "tournament": "TEST RECURRENCE 2022 REBUY and ADD ON",
                            "rcb": 0
                        }
                    },
                    {
                        "milestone_id": 3,
                        "coins": 300,
                        "prizes": {
                            "rcb": 100,
                            "commission": 100
                        }
                    },
                    {
                        "milestone_id": 4,
                        "coins": 400,
                        "prizes": {
                            "commission": 100
                        }
                    }
                ],
                "expire_on": "2022-08-31 18:14:25",
                "total_coins_earned": 200,
                "total_coins_consumed": 100
            }
        ],
        "lifetime_claim_prize_amount": 240,
        "lifetime_ticket_amount": 40,
        "lifetime_rcb_claim_amount": 200,
        "lifetime_rcc_claim_amount": 0,
        "lifetime_cash_claim_amount": 0,
        "has_active_targets": true,
        "has_expired_targets": true
    }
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
                        prizes : {...milestone.prizes}
                    }
                })
            }
        }),
        totalWinningAmount: data.lifetime_claim_prize_amount || 0,
        totalTicketsAmount: data.lifetime_ticket_amount || 0,
        totalRccAmount: data.lifetime_rcc_claim_amount || 0,
        totalRcbAmount: data.lifetime_rcb_claim_amount || 0,
        totalCashAmount: data.lifetime_cash_claim_amount || 0,
        hasExpiredTargets: data.has_expired_targets || false
    }
    return tempData;
  }
}
