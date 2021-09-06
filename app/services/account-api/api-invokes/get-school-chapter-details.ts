import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetSchoolChapterDetails implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.SCHOOL_CHAPTER_DETAILS}?${queryString}`, {
      baseURL: 'https://22k6rrmqo0.execute-api.ap-south-1.amazonaws.com/dev/v1',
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
    const responseObj = {
      chapterDetails: [],
      videos: [],
      quizzes: []
    }

    if (typeof response !== 'string') {
      responseObj.chapterDetails = response.data[0]
      response.data[0].videoAndQuiz.forEach(videoQuiz => {
        if (videoQuiz.type === 'video') {
          responseObj.videos.push(videoQuiz)
        } else {
          responseObj.quizzes.push(videoQuiz)
        }
      })
    }

    return responseObj
  }
}
