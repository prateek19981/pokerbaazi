import { flow, Instance, types } from 'mobx-state-tree'

import { SchoolQuizModel } from '../school-quiz-store'
import { SchoolCoursesData, SchoolCoursesModel } from '../school-courses'
import { SchoolHomeData, SchoolHomeModel } from '../school-home-store'
import { SchoolFeedsData, SchoolFeedsModel } from '../school-feed'
import { withEnvironment } from '../../../models/extensions/with-environment'

import { Api } from '../../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'
import { withRootStore } from '../../../models/extensions/with-root-store'

const schoolRootStoreProps = {
  SchoolQuizStore: types.optional(SchoolQuizModel, {}),
  SchoolCoursesStore: types.optional(SchoolCoursesModel, SchoolCoursesData),
  SchoolHomeStore: types.optional(SchoolHomeModel, SchoolHomeData),
  SchoolFeedsStore: types.optional(SchoolFeedsModel, SchoolFeedsData),
}

const schoolRootStoreVolatileProps = () => ({
  schoolAppStatus: [],
  schoolVideoData: [],
  schoolQuizData: {},
})

const schoolRootStoreActions = (self) => {

  const getAppStatusData = (userData) => {
    for (const obj in userData) {
      if (userData[obj]) {
        const { chapterProgress } = userData[obj]
        chapterProgress.forEach(chapter => {
          const { quizProgress, videoProgress } = chapter
          quizProgress.forEach(quiz => {
            self.schoolQuizData[quiz.quizId] = { status: quiz.status, userAnswers: { ...quiz.userAnswers } }
          })
          videoProgress.forEach(video => {
            self.schoolVideoData[video.videoId] = { status: video.status }
          })
        })
      }
    }
  }

  const getUserSchoolData = flow(function* (screenId) {
    try {
      const resp = yield Api.getUserSchoolData()
      self.schoolAppStatus = resp.msg
      getAppStatusData(resp.msg)
      self.SchoolQuizStore.getInitialQuizStatus()
    } catch (err) {
      if (err.message.toLowerCase() !== 'no record found!') {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getUserProgressFailed',
        }
        Sentry.log(`Fetch quiz data: ${err}`)
        // self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }
  })
  return {
    getUserSchoolData
  }

}

export const SchoolRootStoreModel = types
  .model('SchoolRootStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(schoolRootStoreProps)
  .volatile(schoolRootStoreVolatileProps)
  .actions(schoolRootStoreActions)

export interface SchoolRootStore extends Instance<typeof SchoolRootStoreModel> {}
