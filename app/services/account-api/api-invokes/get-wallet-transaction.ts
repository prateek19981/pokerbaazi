import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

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
      API_ENDPOINTS.PB_API_ENDPOINT,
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
