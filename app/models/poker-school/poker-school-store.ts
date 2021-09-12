import { flow, Instance, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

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

const schoolRootStoreVolatileProps = () => ({
  appProgress: [],
  appVideoProgress: {},
  appQuizProgress: {},
})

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
          self.appVideoProgress[video.videoId] = { status: video.status, userViewed: { ...video.userViewed } }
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
      const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'pokerSchoolApi.getUserProgressFailed' }
      Sentry.log(`Fetch user progress data: ${error}`)
      self.rootStore.ToasterStore.showSnackbar(snackbarData)
    }
  })
  return {
    fetchUserProgress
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
