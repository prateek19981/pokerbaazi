import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  ChangePasswordResponse,
  ChangePasswordRequest,
} from '../network/api-types'

import { API_ENDPOINTS, API_OK, API_PATH } from '../network/api-constants'

export class ChangePassword implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password
   * @param data
   */
  async invoke(payload: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    console.info('Change Password Request: ', payload)
    const response = await ApiService.getInstance().post(
      API_PATH.RETRIEVE_CHANGE_PASSWORD,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, kind = '' } = response
    if (kind === API_OK) {
      return { kind, status: data.status }
    } else {
      throw new Error(response)
    }
  }
}
