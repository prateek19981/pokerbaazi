import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { API_PATH, API_OK } from '../network/api-constants'

export class GetReferralCode implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_REFERRALCODE_V2, {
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
    const { data = {} } = response
    const referralCodeData = {
      referralCode: data.referal_code,
      friendsInvited: data.friends_invited,
      invitationsLeft: data.invitations_left,
      bonusLeft: data.bonus_left,
      bonusEarned: data.bonus_earned,
      bonusBreakup: data.bonus_breakup.filter(i => i.activity_key !== 'recurrence_deposit' && i.activity_key !== 'first_time_deposit').map(item => ({
        activityKey: item.activity_key,
        activityDesc: item.activity_desc,
        bonusEarned: item.bonus_earned,
        coinType: item.coin_type
      })),
      rafStatus: data.raf_status
    }

    return { referralCodeData }
  }

}
