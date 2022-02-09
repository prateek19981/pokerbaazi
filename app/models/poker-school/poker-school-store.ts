import { flow, Instance, types } from 'mobx-state-tree'

import { PokerSchoolQuizModel } from './poker-school-quiz'
import { PokerSchoolCoursesModel } from './poker-school-courses'
import { PokerSchoolHomeModel } from './poker-school-home'
import { PokerSchoolFeedsModel } from './poker-school-feeds'

import { withEnvironment } from '../extensions/with-environment'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../extensions/with-root-store'

const schoolRootStoreProps = {
  Quiz: types.optional(PokerSchoolQuizModel, {}),
  Courses: types.optional(PokerSchoolCoursesModel, {}),
  Home: types.optional(PokerSchoolHomeModel, {}),
  Feeds: types.optional(PokerSchoolFeedsModel, {}),
}

const initialState = {
  appProgress: [],
  appQuizProgress: {},
  appVideoProgress: {},
  courseProgress: {},
  appLastSeenCoursesComponent: {}
}

const schoolRootStoreVolatileProps = () => ({
  appProgress: [],
  appQuizProgress: {},
  appVideoProgress: {},
  courseProgress: {},
  appLastSeenCoursesComponent: {}
})

const schoolRootStoreActions = (self) => ({

  getSchoolUserProgress: (userProgress = []) => {
    userProgress.forEach(progress => {
      const { chapterProgress } = progress
      chapterProgress.forEach(chapter => {
        const { quizProgress, videoProgress } = chapter
        quizProgress.forEach(quiz => {
          if (quiz.quizId) {
            self.appQuizProgress[quiz.quizId] = { status: quiz.status, userAnswers: { ...quiz.userAnswers } }
          }
        })
        videoProgress.forEach(video => {
          if (video.videoId) {
            self.appVideoProgress[video.videoId] = { status: video.status, watchedTime: video.watchedTime ? video.watchedTime : null }
          }
        })
      })
    })
  },

  fetchUserProgress: flow(function* () {
    try {
      const resp = yield Api.getPokerSchoolUserProgress()
      self.appProgress = resp.msg
      self.courseProgress = resp.msg.courseProgress
      self.getSchoolUserProgress(resp.msg.userProgress)
      self.Quiz.getSchoolQuizzesStatus()
      self.Courses.getSchoolVideosStatus()
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getUserProgressFailed', sentryLogText: 'getPokerSchoolUserProgress' })
    }
  }),

  postUserSchoolBulkProgress: flow(function* () {
    try {
      self.Quiz.postUserQuizzesResponsesData()
      self.Courses.postUserVideoTimeElapsedData()
      const payload = {
        bulkData: [
          ...self.Quiz.postUserQuizzesResponses,
          ...self.Courses.postVideoStatus
        ]
      }
      if (payload.bulkData.length) yield Api.postUserSchoolProgress(payload)
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'postUserSchoolBulkProgressFailed', sentryLogText: 'postUserSchoolBulkProgress' })
    }
  }),

  getLastSeenCoursesComponent: (lastSeenCourses = []) => {
    lastSeenCourses.forEach(course => {
      const { chapterProgress, courseId } = course
      chapterProgress.forEach(chapter => {
        const { videoProgress } = chapter
        videoProgress.forEach(video => {
          self.appLastSeenCoursesComponent[courseId] = { videoId: video.videoId }
        })
      })
    })
  },

  fetchLastSeenCoursesComponent: flow(function* () {
    try {
      const resp = yield Api.getPokerSchoolLastSeenCourseComponent()
      self.getLastSeenCoursesComponent(resp.msg.lastSeenCourses)
      self.Courses.getSchoolLastSeenCoursesVideo()
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'fetchLastSeenCoursesComponentFailed', sentryLogText: 'fetchLastSeenCoursesComponent' })
    }
  }),

  postUserLastSeenCoursesVideoBulkData: flow(function* () {
    try {
      self.Courses.postUserLastSeenCoursesVideo()
      const payload = {
        LastSeenData: [
          ...self.Courses.userLastSeenCoursesVideoData
        ]
      }
      if (payload.LastSeenData.length) yield Api.postLastSeenCourseComponent(payload)
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'postUserLastSeenCoursesVideoBulkDataFailed', sentryLogText: 'postUserLastSeenCoursesVideoBulkData' })
    }
  }),

  clearUserProgressData: () => {
    Object.keys(initialState).forEach(key => {
      self[key] = initialState[key]
    })
  },

  postUserSchoolProgressLastSeenData: flow(function* () {
    // yield self.postUserSchoolBulkProgress()
    yield self.postUserLastSeenCoursesVideoBulkData()
  }),

  clearUserSchoolData: () => {
    self.Quiz.clearQuizzesData()
    self.Courses.clearVideosData()
    self.Feeds.clearFeedsData()
    self.Home.clearHomeData()
    self.clearUserProgressData()
  }
})

export const PokerSchoolModel = types
  .model('PokerSchoolStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(schoolRootStoreProps)
  .volatile(schoolRootStoreVolatileProps)
  .actions(schoolRootStoreActions)

export interface PokerSchoolStore extends Instance<typeof PokerSchoolModel> {}
