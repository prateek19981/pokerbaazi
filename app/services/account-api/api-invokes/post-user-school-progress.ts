import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostUserSchoolProgress implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.POST_SCHOOL_DATA, payload, {
      baseURL: 'https://1e4mn8zv0j.execute-api.ap-south-1.amazonaws.com/dev/v1'
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
