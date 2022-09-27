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
    if (response.data?.length) {
      responseObj.homeScreen = response.data
      response.data.forEach(sectionObj => Object.keys(sectionObj)
        .forEach(sectionKey => {
          if (sectionKey === 'LiveStream' && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenLiveStreamHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenLiveStream = sectionObj[sectionKey].data.map(liveStream => {
              /*
                *use
                * "const videoId = liveStream.youtubeURL.split('v=')[1]"
                * as videoID, when using YouTube url from BO
               */
              const videoId = liveStream.youtubeURL
              const tags = Array.isArray(liveStream.tags) ? liveStream.tags : Object.values(liveStream.tags)
              return { ...liveStream, videoId, tags }
            })
          } else if (sectionKey === 'Feeds' && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenFeedsHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenFeeds = sectionObj[sectionKey].data
          } else if (sectionKey === 'courses' && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenCoursesHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenCourses = sectionObj[sectionKey].data
          } else if (sectionKey === 'FreeLesson' && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenFreeLessonsHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenFreeLessons = sectionObj[sectionKey].data.map(freeLesson => {
              const videoId = freeLesson.videoURL.split('v=')[1]
              return { ...freeLesson, videoId, id: freeLesson.lessonId, type: SchoolItemType.VIDEO }
            })
          } else if (sectionKey === SchoolItemType.QUIZ && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenQuizzesHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenQuizzes = sectionObj[sectionKey].data.map(quiz => {
              return { ...quiz, id: quiz.quizId, type: SchoolItemType.QUIZ }
            })
          } else if (sectionKey === 'Banner' && sectionObj[sectionKey].data.length) {
            responseObj.homeScreenBannersHeader = sectionObj[sectionKey].header || ''
            responseObj.homeScreenBanners = sectionObj[sectionKey].data
          }
        }),
      )
      response.data.forEach(sectionList => Object.keys(sectionList)
        .forEach(section => {
          if (sectionList[section].data.length) {
            responseObj.homeScreenOrder.push(section.toLowerCase())
          }
        }))
    }
    return responseObj
  }
}
