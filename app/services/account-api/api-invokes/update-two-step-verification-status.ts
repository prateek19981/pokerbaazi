import { Logger } from '@baazi-games/rn-services-logger'

import ApiService from '../network/api-service'
import { BaseApiHandler, TwoStepVerificationStatusResponse, TwoStepVerificationStatusRequest } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class UpdateTwoStepVerificationStatus implements BaseApiHandler {
  /**
   * Function to invoke PUT API to update two step verification status
   */
  async invoke(
    payload: TwoStepVerificationStatusRequest,
  ): Promise<TwoStepVerificationStatusResponse> {
    Logger.info('Update Two Verification Request ', JSON.stringify(payload))
    const result = await ApiService.getInstance().put(API_PATH.CHANGE_TWO_STEP_VERIFICATION,
      {
        otp: payload.otp,
        status: payload.status,
      }
    )

    const { data = {}, kind = '' } = result
    const { response } = data

    return { kind, status: response.data.status }
  }
}
