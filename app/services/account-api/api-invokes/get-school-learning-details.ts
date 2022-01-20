import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { formatHMSToSec, formatStringToHHMMSS } from '@utils'
import { SchoolItemType } from '@constants'

export class GetSchoolLearningDetails implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    const result = await ApiService.getInstance().get(`${API_PATH.SCHOOL_COURSE_DETAILS}`, {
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
      courseDetails: {},
      courseChapterDetails: {}
    }
    if (response.data.length) {
      for (const obj of response.data) {
        let totalVideoDuration = 0
        const { chapterData, name = '', description = '', courseId, ...restCourseDetails } = obj
        responseObj.courseChapterDetails[courseId] = []
        chapterData.forEach((chapter, index) => {
          const { videoAndQuiz, title = '', description = '', chapterId } = chapter
          responseObj.courseChapterDetails[courseId].push({ title: title.trim(), description: description.trim(), chapterNumber: index + 1, id: chapterId })
          let lessonNumber = 0
          videoAndQuiz.forEach(chapterItem => {
            if (chapterItem.type === SchoolItemType.VIDEO) {
              lessonNumber = lessonNumber + 1
              const videoId = chapterItem.url.split('v=')[1]
              totalVideoDuration = totalVideoDuration + formatHMSToSec(formatStringToHHMMSS(chapterItem.duration))
              responseObj.courseChapterDetails[courseId].push({ ...chapterItem, videoId, courseContentType: 'courseVideo', lessonNumber, thumbnail: chapterItem.videoThumbnail, chapterTitle: title.trim() })
            } else {
              responseObj.courseChapterDetails[courseId].push({ ...chapterItem, courseContentType: 'courseQuiz', id: chapterItem.quizId, chapterTitle: title.trim() })
            }
          })
        })
        responseObj.courseDetails[courseId] = { name: name.trim(), description: description.trim(), courseId, ...restCourseDetails, totalVideoDuration }
      }
    }
    return responseObj
  }
}
