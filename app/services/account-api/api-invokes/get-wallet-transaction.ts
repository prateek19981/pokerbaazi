import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetWalletTransaction implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    // console.log("in GetWalletTransaction: ", params, API_PATH.RETRIEVE_WALLET_TRANSACTION)
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_WALLET_TRANSACTION}?${queryString}`,
      config.ACCOUNT_API,
    )
    // console.log("WALLET_TRANSACTION: ", result)
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
