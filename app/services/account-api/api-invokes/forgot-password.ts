import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  ChangePasswordResponse,
  ChangePasswordRequest,
} from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class ForgotPassword implements BaseApiHandler {
  /**
   * Function to invoke PUT API to reset the password
   * @param data
   */
  async invoke(payload) {
    const response = await ApiService.getInstance().put(API_PATH.FORGOT_PASSWORD, payload, {
      transformResponse: this.transformResponse
    }
    )
    const { data = {}, kind = '' } = response
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    return response
  }
}
