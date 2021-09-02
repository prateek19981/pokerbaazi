import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetPokerSchoolUserProgress implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user progress
   * @param params
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_SCHOOL_DATA}`, {
      baseURL: 'https://1e4mn8zv0j.execute-api.ap-south-1.amazonaws.com/dev/v1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj = {}
    if (typeof response === 'string') {
      responseObj['userProgress'] = []
    } else {
      responseObj['userProgress'] = response
    }
    return responseObj
  }
}
