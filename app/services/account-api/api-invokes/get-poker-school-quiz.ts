import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetPokerSchoolQuiz implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_QUIZ}?${queryString}`, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse(response) {
    const responseObj: any = {
      quiz: [],
      quizId: '',
      totalQuestions: 0
    }
    if (typeof response !== 'string') {
      responseObj.quiz = response.data[0].questions.map(question => {
        if (question.videoURL) {
          const videoId = question.videoURL.split('v=')[1]
          return { ...question, videoId }
        }
        return { ...question }
      })
      responseObj.quizId = response.data[0].quizId
      responseObj.totalQuestions = response.data[0].questions.length
    }
    return responseObj
  }
}
