import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetReferralCode implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(
      API_PATH.RETRIEVE_REFERRALCODE,
      config.ACCOUNT_API,
      this.transformResponse,
    )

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

    const referralCodeData = {
      referalCode: data.referal_code,
      friendsInvited: data.friends_invited,
      rackbackEarned: data.rackback_earned,
      moreToEarn: data.more_to_earn
    }

    return { referralCodeData }
  }

}
