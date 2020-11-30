import ApiService from '../network/api-service'
import { BaseApiHandler, UserLoginRequest, UserLoginResponse } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class UserLogIn implements BaseApiHandler {
  /**
   * Function to invoke POST API for user log in
   * @param payload
   */
  async invoke(payload: UserLoginRequest): Promise<UserLoginResponse> {
    console.info('User Login Request: ', payload)
    const result = await ApiService.getInstance().post(
      `${API_PATH.LOGIN}`,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, headers = {}, kind = '' } = result
    const { response } = data

    return {
      kind,
      firebaseId: '',
      authType: response.data && response.data.auth_type,
      authToken: headers.authorization && headers.authorization,
    }
  }
}
