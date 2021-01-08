import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  ChangePasswordResponse,
  ChangePasswordRequest,
} from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'

export class ChangePassword implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password
   * @param data
   */
  async invoke(payload: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    const response = await ApiService.getInstance().put(
      API_PATH.RETRIEVE_CHANGE_PASSWORD,
      payload,
      config.ACCOUNT_API,
      this.transformResponse
    )
    const { data = {}, kind = '' } = response
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    return response
  }
}
