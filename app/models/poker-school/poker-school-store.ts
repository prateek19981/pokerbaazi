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
  appVideoProgress: [],
  appQuizProgress: {},
})

const schoolRootStoreActions = (self) => {

  const updateUserProgress = (userData) => {
    for (const obj in userData) {
      if (userData[obj]) {
        const { chapterProgress } = userData[obj]
        chapterProgress.forEach(chapter => {
          const { quizProgress, videoProgress } = chapter
          quizProgress.forEach(quiz => {
            self.appQuizProgress[quiz.quizId] = { status: quiz.status, userAnswers: { ...quiz.userAnswers } }
          })
          videoProgress.forEach(video => {
            self.appVideoProgress[video.videoId] = { status: video.status }
          })
        })
      }
    }
  }

  const fetchUserProgress = flow(function* (screenId) {
    try {
      const resp = yield Api.getPokerSchoolUserProgress()
      self.appProgress = resp.msg
      updateUserProgress(resp.msg)
      self.Quiz.getInitialQuizStatus()
    } catch (err) {
      if (err.message.toLowerCase() !== 'no record found!') {
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'pokerSchoolApi.getUserProgressFailed' }
        Sentry.log(`Fetch user progress data: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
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
