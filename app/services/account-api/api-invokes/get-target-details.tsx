import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetTargetDetails implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_TARGET_DETAILS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const {
      milestones = [],
      target_name: targetName,
      from_date: fromDate,
      to_date: toDate,
      total_claims_count: totalClaimsCount,
      total_claimed_prize_amount: totalClaimedPrizeAmount,
      is_expired: isExpired,
      total_coins_earned: totalCoinsEarned,
      total_coins_consumed: totalCoinsConsumed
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
        commission: null,
        tournament:  null,
        tournamentStartDate:  null,
        rcb: null,
        rcc:  null
      }
      if(prizes?.length) {
        prizes.forEach(item => {
          claimItem[item.type] = item.value || null
          if(item?.tournament_start_date){
            claimItem.tournamentStartDate = item.tournament_start_date
          }
          if(item?.tournament_name){
            claimItem.tournament = item.tournament_name
          }
        })
      }
      targetList.push(claimItem)
    })

    return { targetList, targetName, fromDate, toDate, totalCoinsConsumed, totalCoinsEarned, isExpired, totalClaimsCount, totalClaimedPrizeAmount }
  }
}
