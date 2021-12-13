import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'
import { SchoolItemType } from '@constants'

export class GetSchoolChapterDetails implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.SCHOOL_CHAPTER_DETAILS}?${queryString}`, {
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
      chapterDetails: {},
      videos: [],
      quizzes: []
    }

    if (typeof response !== 'string') {
      const {
        chapterId,
        name,
        description,
        gameType,
        audience,
        thumbnail,
        order
      } = response.data[0]

      const transformedVideoAndQuiz = response.data[0].videoAndQuiz.map(videoQuiz => {
        if (videoQuiz.type === SchoolItemType.VIDEO) {
          const videoId = videoQuiz.url.split('v=')[1]
          return { ...videoQuiz, videoId }
        }
        return videoQuiz
      })
      responseObj.chapterDetails = {
        chapterId,
        name,
        description: description.trim(),
        gameType,
        audience,
        thumbnail,
        order,
        videoAndQuiz: transformedVideoAndQuiz
      }
      transformedVideoAndQuiz.filter(item => item?.questionCount !== 0).forEach(videoQuiz => {
        if (videoQuiz.type === SchoolItemType.VIDEO) {
          responseObj.videos.push(videoQuiz)
        } else {
          responseObj.quizzes.push(videoQuiz)
        }
      })
    }
    return responseObj
  }
}
