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
  schoolQuizData: {}
})

const schoolRootStoreActions = (self) => {
  return {
    getQuizData(quizData) {
      quizData.forEach(item => {
        self.schoolQuizData[item.quizId] = { status: item.status, userAnswers: { ...item.userAnswers } }
      })
    },

    getUserSchoolData: flow(function* (screenId) {
      try {
        // const resp = yield Api.getUserSchoolData(screenId)
        const resp = {
          msg: [{
            "quizId": "61127e646f40100a2131eef5",
            "status": "completed",
            "userAnswers": {
              "61127e646f40100a2131eef6": {
                "1": true,
                "2": true,
                "3": true,
                "4": true
              },
              "61127e646f40100a2131eef7": {
                "1": true,
                "2": true,
                "3": true,
                "4": true,
                "5": true
              },
              "61127e646f40100a2131eef8": {
                "1": true,
                "2": true,
                "3": true,
                "4": true,
                "5": true,
                "6": true
              }
            }
          },
          {
            "quizId": "6110e85f7ca0bc3d07a432f7",
            "status": "completed",
            "userAnswers": {
              "6110e85f7ca0bc3d07a432f8": {
                "2": true
              },
              "6110e85f7ca0bc3d07a432f9": {
                "1": true,
                "2": true,
                "3": true,
                "4": true
              }
            }
          }]
        }
        self.schoolAppStatus = resp.msg
        self.getQuizData(self.schoolAppStatus)
        self.SchoolQuizStore.getInitialQuizStatus()
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch quiz data: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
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
