import { flow, Instance, types } from 'mobx-state-tree'

import { SchoolQuizModel } from '../school-quiz-store'
import { SchoolCoursesData, SchoolCoursesModel } from '../school-courses'
import { SchoolHomeData, SchoolHomeModel } from '../school-home-store'
import { SchoolFeedsData, SchoolFeedsModel } from '../school-feed'
import { withEnvironment } from '../../../models/extensions/with-environment'

import { Api } from '../../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

const schoolRootStoreProps = {
  SchoolQuizStore: types.optional(SchoolQuizModel, {}),
  SchoolCoursesStore: types.optional(SchoolCoursesModel, SchoolCoursesData),
  SchoolHomeStore: types.optional(SchoolHomeModel, SchoolHomeData),
  SchoolFeedsStore: types.optional(SchoolFeedsModel, SchoolFeedsData)
}

const schoolRootStoreVolatileProps = () => ({
  schoolAppStatus: [],
  schoolVideoData: [],
  schoolQuizData: {},
})

const schoolRootStoreActions = (self) => {
  return {
    getAppStatusData(userData) {
      userData.forEach(course => {
        const { chapterProgress } = course
        chapterProgress.forEach(chapter => {
          const { quizProgress, videoProgress } = chapter
          quizProgress.forEach(quiz => {
            self.schoolQuizData[quiz.quizId] = { status: quiz.status, userAnswers: { ...quiz.userAnswers } }
          })
          videoProgress.forEach(video => {
            self.schoolVideoData[video.videoId] = { status: video.status }
          })
        })
      })
    },

    getUserSchoolData: flow(function* (screenId) {
      try {
        const resp = yield Api.getUserSchoolData()
        self.schoolAppStatus = resp.msg
        self.getAppStatusData(self.schoolAppStatus)
        self.SchoolQuizStore.getInitialQuizStatus()
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch quiz data: ${err}`)
        // self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),
  }
}

export const SchoolRootStoreModel = types
  .model('SchoolRootStore')
  .extend(withEnvironment)
  .props(schoolRootStoreProps)
  .volatile(schoolRootStoreVolatileProps)
  .actions(schoolRootStoreActions)

export interface SchoolRootStore extends Instance<typeof SchoolRootStoreModel> {}
