import ApiService from '../network/api-service'
import { BaseApiHandler, TwoStepVerificationStatusResponse } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetTwoStepVerificationStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch two step verification status
   */
  async invoke(): Promise<TwoStepVerificationStatusResponse> {
    const result = await ApiService.getInstance().get(
      API_PATH.RETRIEVE_TWO_STEP_VERIFICATION,
      config.ACCOUNT_API,
    )

    const { kind, data } = result
    const { response } = data
    return { kind, status: response.data.status }
  }
}
