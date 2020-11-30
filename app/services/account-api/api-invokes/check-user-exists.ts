import ApiService from '../network/api-service'
import { BaseApiHandler, UserExistsResponse } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class UserExists implements BaseApiHandler {
  /**
   * Function to invoke GET API to check user exists or not
   */
  async invoke(params): Promise<UserExistsResponse> {
    const queryParams = [params]
    const queryString = getQueryString(queryParams)
    const result = await ApiService.getInstance().get(
      `${API_PATH.USER_EXISTS}?${queryString}`,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { response = {} } = result.data
    const { data = {} } = response
    return {
      kind: result.kind,
      exists: data.exists,
      authType: data.auth_type,
    }
  }
}
