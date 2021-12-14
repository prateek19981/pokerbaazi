import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetPokerSchoolUserProgress implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user progress
   * @param params
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_SCHOOL_DATA}`, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj: any = {
      userProgress: []
    }
    if (typeof response !== 'string') {
      responseObj.userProgress = response.data
    }
    return responseObj
  }
}
