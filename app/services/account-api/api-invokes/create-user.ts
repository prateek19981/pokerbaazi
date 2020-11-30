import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult, User } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class CreateUser implements BaseApiHandler {
  /**
   * Function to invoke POST API to create user
   * @param payload
   */
  async invoke(payload: User): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.GET_USER_PATH, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
