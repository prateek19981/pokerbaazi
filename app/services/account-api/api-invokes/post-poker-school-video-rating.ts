import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class PostPokerSchoolVideoRating implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user video ratings
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.POST_VIDEO_RATING, payload, {
      baseURL: config.SCHOOL_API
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
