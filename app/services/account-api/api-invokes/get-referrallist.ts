import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetReferralList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(
      API_PATH.RETRIEVE_REFERRALLIST,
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
    const referralList = data.map(item => {
      return {
        referralName: item.referral_name,
        totalMoneyEarned: item.total_money_earned,
        fTD: item.ftd,
        kycStatus: item.kyc_status,
        totalDeposit: item.total_deposit,
      }
    })

    return { referralList }
  }

}
