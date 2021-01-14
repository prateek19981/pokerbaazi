import ApiService from '../network/api-service'
import { UserCrendentialsResponse, BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserCredentials implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(username: string): Promise<UserCrendentialsResponse> {
    const result = await ApiService.getInstance().get(`${API_PATH.GET_USER_CREDENTIALS}?uuid=${username}`, {
      baseURL: config.ACCOUNT_MOCK_API
    })

    const { data } = result
    const { response } = data

    return {
      kind: API_OK,
      data: {
        firebaseId: response.data.firebase_id,
        emailMask: response.data.email_mask,
        mobileMask: response.data.mobile_mask,
      },
    }
  }
}
