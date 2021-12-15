import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { SchoolItemType } from '@constants'

export class GetSchoolHomeScreen implements BaseApiHandler {
  /**
   * Function to invoke PUT API to change the password status
   * @param
   */
  async invoke(): Promise<APIResult> {
    // TODO: define request type.
    const result = await ApiService.getInstance().get(API_PATH.SCHOOL_HOME_SCREEN, {
      baseURL: config.SCHOOL_API,
      transformResponse: this.transformResponse,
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
      homeScreen: [],
      homeScreenOrder: [],
      homeScreenLiveStream: [],
      homeScreenCourses: [],
      homeScreenFreeLessons: [],
      homeScreenQuizzes: [],
      homeScreenBanners: [],
      homeScreenFeeds: [],
      homeScreenLiveStreamHeader: '',
      homeScreenCoursesHeader: '',
      homeScreenFreeLessonsHeader: '',
      homeScreenQuizzesHeader: '',
      homeScreenBannersHeader: '',
      homeScreenFeedsHeader: '',
    }
    if (typeof response !== 'string') {
      responseObj.homeScreen = response.data
      response.data.forEach(sectionObj => Object.keys(sectionObj)
        .forEach(sectionKey => {
          if (sectionKey === 'LiveStream') {
            responseObj.homeScreenLiveStream = sectionObj[sectionKey].data || []
            responseObj.homeScreenLiveStreamHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenLiveStream = responseObj.homeScreenLiveStream.map(liveStream => {
              const videoId = liveStream.youtubeURL.split('v=')[1]
              const tags = Array.isArray(liveStream.tags) ? liveStream.tags : Object.values(liveStream.tags)
              return { ...liveStream, videoId, tags }
            })
          } else if (sectionKey === 'Feeds') {
            responseObj.homeScreenFeedsHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenFeeds = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'courses') {
            responseObj.homeScreenCoursesHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenCourses = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'FreeLesson') {
            responseObj.homeScreenFreeLessonsHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenFreeLessons = sectionObj[sectionKey].data || []
            responseObj.homeScreenFreeLessons = responseObj.homeScreenFreeLessons.map(freeLesson => {
              const videoId = freeLesson.videoURL.split('v=')[1]
              return { ...freeLesson, videoId, id: freeLesson.lessonId, type: SchoolItemType.VIDEO }
            })
          } else if (sectionKey === SchoolItemType.QUIZ) {
            responseObj.homeScreenQuizzesHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenQuizzes = sectionObj[sectionKey].data?.filter(item => Number(item.questionCount) !== 0) || []
            responseObj.homeScreenQuizzes = responseObj.homeScreenQuizzes.map(quiz => {
              return { ...quiz, id: quiz.quizId, type: SchoolItemType.QUIZ }
            })
          } else if (sectionKey === 'Banner') {
            responseObj.homeScreenBannersHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenBanners = sectionObj[sectionKey].data || []
          }
        }),
      )
      response.data.forEach(sectionList => Object.keys(sectionList)
        .forEach(section => {
          if (sectionList[section].data) {
            responseObj.homeScreenOrder.push(section.toLowerCase())
          }
        }))
    }
    return responseObj
  }
}
