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

const schoolRootStoreVolatileProps = () => initialState

const schoolRootStoreActions = (self) => {

  const getSchoolUserProgress = (userProgress = []) => {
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
  }

  const fetchUserProgress = flow(function* (screenId) {
    try {
      const resp = yield Api.getPokerSchoolUserProgress()
      self.appProgress = resp.msg
      getSchoolUserProgress(resp.msg.userProgress?.data)
      self.Quiz.getSchoolQuizzesStatus()
      self.Courses.getSchoolVideosStatus()
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getUserProgressFailed', sentryLogText: 'getPokerSchoolUserProgress' })
    }
  })

  const clearUserProgressData = () => {
    Object.keys(initialState).forEach(key => {
      self[key] = initialState[key]
    })
  }

  const clearUserSchoolData = () => {
    self.Quiz.clearQuizzesData()
    self.Courses.clearVideosData()
    self.Feeds.clearFeedsData()
    self.Home.clearHomeData()
    clearUserProgressData()
  }

  return {
    fetchUserProgress,
    clearUserSchoolData
  }
}

export const PokerSchoolModel = types
  .model('PokerSchoolStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(schoolRootStoreProps)
  .volatile(schoolRootStoreVolatileProps)
  .actions(schoolRootStoreActions)

export interface PokerSchoolStore extends Instance<typeof PokerSchoolModel> {}
