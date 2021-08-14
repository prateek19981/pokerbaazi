import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostInitKyc implements BaseApiHandler {
  /**
   * Function to invoke POST API to initiate KYC
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.INITIATE_KYC, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
