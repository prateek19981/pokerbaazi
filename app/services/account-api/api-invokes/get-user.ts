import ApiService from '../network/api-service'
import { BaseApiHandler, GetUserResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user details
   */
  async invoke(): Promise<GetUserResult> {
    const result = await ApiService.getInstance().get(API_PATH.GET_USER_PATH, {
      baseURL: config.ACCOUNT_MOCK_API
    })
    const { data = {}, kind = '' } = result
    return { kind, user: data }
  }
}
