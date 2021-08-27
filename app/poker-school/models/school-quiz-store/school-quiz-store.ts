import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../../models/extensions/with-root-store'
import { Api } from '../../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'
import { StatusType } from '../school-home-store/school-home-store'

export enum AnswerType {
  WRONG = 'WRONG',
  SKIPPED = 'SKIPPED',
  CORRECT = 'CORRECT'
}

const SchoolQuizModel = types
  .model('SchoolQuizModel', {
    // userResponses: types.frozen({})
  })
  .extend(withRootStore)
  .volatile(() => ({
    questionnaire: [],
    totalQuestions: 0,
    quizId: '',
    userResponses: {},
    scoreDetails: {
      [AnswerType.CORRECT]: 0,
      [AnswerType.WRONG]: 0,
      [AnswerType.SKIPPED]: 0
    },
    questionnaireData: [],
    isQuizSubmitted: false,
    freeQuizzes: [],
    quizStatus: {},
    activeList: [],
    nextItem: {},
  }))
  .views(self => ({
    getQuizStatus: (quizId) => {
      return self.userResponses[quizId] && self.userResponses[quizId].status === 'completed' ? StatusType.COMPLETED
        : self.userResponses[quizId] && self.userResponses[quizId].status === StatusType.RESUME ? StatusType.RESUME
          : StatusType.STARTED
    }
  }))
  .actions((self) => ({
    fetchQuestionnaire: flow(function* (screenId: string, quizId: string) {
      try {
        self.quizId = quizId
        const params = [
          { key: 'quizId', value: quizId }
        ]
        const resp = yield Api.getPokerSchoolQuiz(params)
        self.questionnaire = resp.msg
        self.totalQuestions = self.questionnaire.length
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

    fetchFreeQuizzes: flow(function* (screenId: string) {
      try {
        const resp = yield Api.getPokerSchoolFreeQuizzes()
        self.freeQuizzes = resp.msg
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

    setUserResponses(answers) {
      self.userResponses[self.quizId] = { status: StatusType.RESUME, userAnswers: { ...self.userResponses[self.quizId]?.userAnswers, ...answers } }
      self.userResponses = { ...self.userResponses }
    },

    getInitialQuizStatus() {
      self.userResponses = self.rootStore.SchoolRootStore.schoolQuizData
    },

    getScoreDetails(screenId: string, quizId: string) {
      try {
        self.scoreDetails = {
          [AnswerType.CORRECT]: 0,
          [AnswerType.WRONG]: 0,
          [AnswerType.SKIPPED]: 0
        }
        self.questionnaireData = []
        const userResponses = self.userResponses[quizId].userAnswers
        self.questionnaire.forEach(item => {
          if (userResponses[item.questionId] && Object.keys(userResponses[item.questionId]).length) {
            const userAnswersLength = Object.keys(userResponses[item.questionId]).length
            const correctOptionsLength = Object.keys(item.correctOptions).length
            if (Object.keys(userResponses[item.questionId]).every(key => item.correctOptions[key]) && (userAnswersLength === correctOptionsLength)) {
              self.scoreDetails[AnswerType.CORRECT] = self.scoreDetails[AnswerType.CORRECT] + 1
              self.questionnaireData.push({ questionId: item.questionId, answer: AnswerType.CORRECT })
            } else {
              self.scoreDetails[AnswerType.WRONG] = self.scoreDetails[AnswerType.WRONG] + 1
              self.questionnaireData.push({ questionId: item.questionId, answer: AnswerType.WRONG })
            }
          } else {
            self.scoreDetails[AnswerType.SKIPPED] = self.scoreDetails[AnswerType.SKIPPED] + 1
            self.questionnaireData.push({ questionId: item.questionId, answer: AnswerType.SKIPPED })
          }
        })
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch quiz data: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    },

    resetScoreDetails() {
      self.scoreDetails = {
        [AnswerType.CORRECT]: 0,
        [AnswerType.WRONG]: 0,
        [AnswerType.SKIPPED]: 0
      }
      self.questionnaireData = []
    },

    postUserSchoolData: flow(function* (screenId: string, payload: any) {
      try {
        self.isQuizSubmitted = true
        yield Api.postUserSchoolData(payload)
        self.userResponses[payload.componentId] = { status: 'completed', userAnswers: { ...self.userResponses[payload.componentId].userAnswers } }
        self.userResponses = { ...self.userResponses }
        self.isQuizSubmitted = false
      } catch (error) {
        self.isQuizSubmitted = false
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.postUserDataFailed',
        }
        Sentry.log(`Post user data failed error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    updateActiveList(list) {
      self.activeList = list
    },

    getNextItemFromActiveList(currentItem) {
      const currentItemIndex = self.activeList.findIndex(item => item.quizId === currentItem)
      self.nextItem = (currentItemIndex + 1 < self.activeList.length) ? self.activeList[currentItemIndex + 1] : self.activeList[currentItemIndex]
    }

  }))

export default SchoolQuizModel
