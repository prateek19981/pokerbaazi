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
}

const schoolRootStoreVolatileProps = () => ({
  appProgress: [],
  appQuizProgress: {},
  appVideoProgress: {},
})

const schoolRootStoreActions = (self) => ({

  getSchoolUserProgress: (userProgress = []) => {
    userProgress.forEach(progress => {
      const { chapterProgress } = progress
      chapterProgress.forEach(chapter => {
        const { quizProgress, videoProgress } = chapter
        quizProgress.forEach(quiz => {
          self.appQuizProgress[quiz.quizId] = { status: quiz.status, userAnswers: { ...quiz.userAnswers } }
        })
        videoProgress.forEach(video => {
          self.appVideoProgress[video.videoId] = { status: video.status }
        })
      })
    })
  },

  fetchUserProgress: flow(function* (screenId: string) {
    try {
      const resp = yield Api.getPokerSchoolUserProgress()
      self.appProgress = resp.msg
      self.getSchoolUserProgress(resp.msg.userProgress)
      self.Quiz.getSchoolQuizzesStatus()
      self.Courses.getSchoolVideosStatus()
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getUserProgressFailed', sentryLogText: 'getPokerSchoolUserProgress' })
    }
  }),

  clearUserProgressData: () => {
    Object.keys(initialState).forEach(key => {
      self[key] = initialState[key]
    })
  },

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
