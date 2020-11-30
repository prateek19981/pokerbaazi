/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class GetKycStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch KYC status
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(
      API_PATH.RETRIEVE_KYC_STATUS,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, kind = '' } = result
    const { response } = data

    return { kind, msg: response.data && response.data.remaining_steps }
  }
}
