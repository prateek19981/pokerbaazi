import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetPokerSchoolBadgeInfo implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.SCHOOL_WELCOME_BADGE, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse(response) {
    const responseObj: any = {
      userBadgeProgressInfo: {},
    }
    if (response.data?.length) {
      responseObj.userBadgeProgressInfo = response.data
    }
    return responseObj
  }
}
