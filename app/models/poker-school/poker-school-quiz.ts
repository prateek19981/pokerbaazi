import { flow, types } from 'mobx-state-tree'

import { AnswerType, SNACKBAR_STATUS, StatusType } from '@constants'
import { Sentry } from '@services'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../extensions/with-root-store'

export const PokerSchoolQuizModel = types
  .model('PokerSchoolQuiz', {
    // userResponses: types.frozen({})
  })
  .extend(withRootStore)
  .volatile(() => ({
    questionnaire: [],
    totalQuestions: 0,
    quizId: '',
    userQuizzesResponses: {},
    questionnaireScore: {
      [AnswerType.CORRECT]: 0,
      [AnswerType.WRONG]: 0,
      [AnswerType.SKIPPED]: 0,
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
      return self.userQuizzesResponses[quizId] && self.userQuizzesResponses[quizId].status === 'completed' ? StatusType.COMPLETED
        : self.userQuizzesResponses[quizId] && self.userQuizzesResponses[quizId].status === StatusType.RESUME ? StatusType.RESUME
          : StatusType.STARTED
    },
  }))
  .actions((self) => ({
    fetchQuestionnaire: flow(function* (screenId: string, quizId: string, quizType = 'freeQuiz') {
      try {
        self.quizId = quizId
        const params = [
          { key: 'quizId', value: quizId },
        ]
        let resp
        if (quizType === 'chapter') {
          resp = yield Api.getPokerSchoolChapterQuiz(params)
        } else {
          resp = yield Api.getPokerSchoolQuiz(params)
        }
        self.questionnaire = resp.msg.quiz
        self.totalQuestions = resp.msg.totalQuestions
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
        self.freeQuizzes = resp.msg.quizzes.data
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

    setUserQuizzesResponses(answers) {
      self.userQuizzesResponses[self.quizId] = {
        status: StatusType.RESUME,
        userAnswers: { ...self.userQuizzesResponses[self.quizId]?.userAnswers, ...answers },
      }
      self.userQuizzesResponses = { ...self.userQuizzesResponses }
    },

    getSchoolQuizzesStatus() {
      self.userQuizzesResponses = self.rootStore.PokerSchoolStore.appQuizProgress
    },

    getQuestionnaireScore(screenId: string, quizId: string) {
      try {
        self.questionnaireScore = {
          [AnswerType.CORRECT]: 0,
          [AnswerType.WRONG]: 0,
          [AnswerType.SKIPPED]: 0,
        }
        self.questionnaireData = []
        const userQuizResponses = self.userQuizzesResponses[quizId].userAnswers
        self.questionnaire.forEach(question => {
          if (userQuizResponses[question.questionId] && Object.keys(userQuizResponses[question.questionId]).length) {
            const userAnswersLength = Object.keys(userQuizResponses[question.questionId]).length
            const correctOptionsLength = Object.keys(question.correctOptions).length
            if (Object.keys(userQuizResponses[question.questionId]).every(optionId => question.correctOptions[optionId]) && (userAnswersLength === correctOptionsLength)) {
              self.questionnaireScore[AnswerType.CORRECT] = self.questionnaireScore[AnswerType.CORRECT] + 1
              self.questionnaireData.push({ questionId: question.questionId, answer: AnswerType.CORRECT })
            } else {
              self.questionnaireScore[AnswerType.WRONG] = self.questionnaireScore[AnswerType.WRONG] + 1
              self.questionnaireData.push({ questionId: question.questionId, answer: AnswerType.WRONG })
            }
          } else {
            self.questionnaireScore[AnswerType.SKIPPED] = self.questionnaireScore[AnswerType.SKIPPED] + 1
            self.questionnaireData.push({ questionId: question.questionId, answer: AnswerType.SKIPPED })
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

    resetQuestionnaireScore() {
      self.questionnaireScore = {
        [AnswerType.CORRECT]: 0,
        [AnswerType.WRONG]: 0,
        [AnswerType.SKIPPED]: 0,
      }
      self.questionnaireData = []
    },

    postUserSchoolProgress: flow(function* (screenId: string, payload: any) {
      try {
        self.isQuizSubmitted = true
        yield Api.postUserSchoolProgress(payload)
        self.userQuizzesResponses[payload.componentId] = {
          status: 'completed',
          userAnswers: { ...self.userQuizzesResponses[payload.componentId].userAnswers },
        }
        self.userQuizzesResponses = { ...self.userQuizzesResponses }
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
    },

  }))
