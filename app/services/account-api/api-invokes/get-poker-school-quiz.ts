import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetPokerSchoolQuiz implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_QUIZ}?${queryString}`, {
      baseURL: 'https://22k6rrmqo0.execute-api.ap-south-1.amazonaws.com/dev/v1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj = {
      quiz: [],
      quizId: '',
      totalQuestions: 0
    }
    if (typeof response !== 'string') {
      responseObj.quiz = response.data[0].questions
      responseObj.quizId = response.data[0].quizId
      responseObj.totalQuestions = response.data[0].questions.length
    }
    return responseObj
  }
}
