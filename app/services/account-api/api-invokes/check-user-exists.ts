import ApiService from '../network/api-service'
import { BaseApiHandler, UserExistsResponse } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class UserExists implements BaseApiHandler {
  /**
   * Function to invoke GET API to check user exists or not
   */
  async invoke(params): Promise<UserExistsResponse> {
    const queryParams = [params]
    const queryString = getQueryString(queryParams)
    const result = await ApiService.getInstance().get(
      `${API_PATH.USER_EXISTS}?${queryString}`,
      config.ACCOUNT_API,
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
