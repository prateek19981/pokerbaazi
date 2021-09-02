import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetPokerSchoolFreeQuizzes implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_FREE_QUIZ}`, {
      baseURL: 'https://1e4mn8zv0j.execute-api.ap-south-1.amazonaws.com/dev/v1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj = {}
    if (typeof response === 'string') {
      responseObj['quizzes'] = []
    } else {
      responseObj['quizzes'] = response
    }
    return responseObj
  }
}
