import ApiService from '../network/api-service'
import { BaseApiHandler, UserRegisterResponse } from '../network/api-types'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

export class UserRegister implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier balances
   * @param payload
   */
  async invoke(payload: Record<string, any>): Promise<UserRegisterResponse> {
    const result = await ApiService.getInstance().post(
      `${API_PATH.USER_REGISTER}`,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, response: data }
    } else {
      throw new Error(result)
    }
  }
}
