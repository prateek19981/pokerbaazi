import ApiService from '../network/api-service'
import {
  BaseApiHandler,
  DefaultResult
} from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'

export class ChangePasswordStatus implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param data
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_CHANGE_PASSWORD_STATUS}`,
      config.ACCOUNT_API,
      this.transformResponse,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const { data } = response

    return {
      data
    }
  }
}
