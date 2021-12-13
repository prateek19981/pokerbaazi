import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'
import { SchoolItemType } from '@constants'

export class GetSchoolCourseDetails implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.SCHOOL_COURSE_DETAILS}?${queryString}`, {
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
      courseChapterDetails: []
    }
    if (typeof response !== 'string' && response.data[0]) {
      const { chapterData, name = '', description = '', ...restCourse } = response.data[0]
      responseObj.courseDetails = { name: name.trim(), description: description.trim(), ...restCourse }
      chapterData.forEach((chapter, index) => {
        const { videoAndQuiz, title = '', description = '', chapterId } = chapter
        responseObj.courseChapterDetails.push({ title: title.trim(), description: description.trim(), chapterNumber: index + 1, id: chapterId })
        let lessonNumber = 0
        videoAndQuiz.forEach(chapterItem => {
          if (chapterItem.type === SchoolItemType.VIDEO) {
            lessonNumber = lessonNumber + 1
            const videoId = chapterItem.url.split('v=')[1]
            responseObj.courseChapterDetails.push({ ...chapterItem, videoId, courseContentType: 'courseVideo', lessonNumber, thumbnail: chapterItem.videoThumbnail, chapterTitle: title.trim() })
          } else {
            responseObj.courseChapterDetails.push({ ...chapterItem, courseContentType: 'courseQuiz', id: chapterItem.quizId, chapterTitle: title.trim() })
          }
        })
      })
    }
    return responseObj
  }
}
