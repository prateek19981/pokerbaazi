import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  TwoStepVerificationStatusResponse,
  TwoStepVerificationStatusRequest,
} from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class UpdateTwoStepVerificationStatus implements BaseApiHandler {
  /**
   * Function to invoke PUT API to update two step verification status
   */
  async invoke(
    payload: TwoStepVerificationStatusRequest,
  ): Promise<TwoStepVerificationStatusResponse> {
    console.info('Update Two Verification Request ', JSON.stringify(payload))
    const result = await ApiService.getInstance().put(
      API_PATH.CHANGE_TWO_STEP_VERIFICATION,
      {
        'firebase_id': 'u4034030llfldj98797',
        'auth_token': 'jjeerjourlfmdfmd79879879',
        status: payload.status,
      },
      API_ENDPOINTS.PB_API_ENDPOINT,
    )

    const { data = {}, kind = '' } = result
    const { response } = data

    return { kind, status: response.data.status }
  }
}
