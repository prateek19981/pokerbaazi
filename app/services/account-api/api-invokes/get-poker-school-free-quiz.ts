import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { SchoolItemType } from '@constants'

export class GetPokerSchoolFreeQuizzes implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_FREE_QUIZ}`, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj: any = {
      quizzes: []
    }
    if (typeof response !== 'string') {
      responseObj.quizzes = response.data.map(quiz => {
        return { ...quiz, id: quiz.quizId, type: SchoolItemType.QUIZ }
      })
    }
    return responseObj
  }
}
