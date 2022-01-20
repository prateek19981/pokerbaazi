import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { formatHMSToSec } from '@utils'
import { SchoolQuizVideoFinalStatus } from '@constants'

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
      userProgress: [],
      courseProgress: {}
    }
    if (response.data?.length) {
      for (const obj of response.data) {
        let videoProgressDuration = 0
        const { courseId, chapterProgress, ...rest } = obj
        for (const progressObj of chapterProgress) {
          const { videoProgress } = progressObj
          for (const videoProgressObj of videoProgress) {
            if (videoProgressObj?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
              videoProgressDuration = videoProgressDuration + formatHMSToSec(videoProgressObj.watchedTime)
            }
          }
        }
        responseObj.userProgress.push({ courseId, videoProgressDuration, chapterProgress, ...rest })
        responseObj.courseProgress[courseId] = { videoProgressDuration }
      }
    }
    return responseObj
  }
}
