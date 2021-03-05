import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'
import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
export class RevertWalletTransaction implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch ticket and offers
   */
  async invoke(payload): Promise<APIResult> {
    // console.log("revert payload", payload)
    const result = await ApiService.getInstance().put(API_PATH.REVERT_WALLET_TRANSACTION, payload, {
      baseURL: config.TRANSACTION_API,
    })
    // console.log("revert response: ", result)
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
