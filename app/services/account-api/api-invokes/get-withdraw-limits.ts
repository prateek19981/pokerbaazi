import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getAvatarIcon, getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetWithdrawLimits implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    // const queryString = getQueryString('')
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_WITHDRAW_LIMITS}`,
      {
        baseURL: 'https://nxtgenapiqa.alphabetabox.com/txn'
      })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
