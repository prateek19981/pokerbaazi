import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, KYC_INIT_API_TIMEOUT } from '../network/api-constants'

export class PostInitKyc implements BaseApiHandler {
  /**
   * Function to invoke POST API to initiate KYC
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.INITIATE_KYC, payload, {
      extras: {
        timeout: KYC_INIT_API_TIMEOUT
      }
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
