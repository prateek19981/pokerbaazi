import { flow, types } from 'mobx-state-tree'

import { AnswerType, SchoolItemType, SchoolQuizVideoFinalStatus, StatusType } from '@constants'
import { Api } from '../../services/account-api'
import { withRootStore } from '../extensions/with-root-store'

const initialState = {
  questionnaire: [],
  totalQuestions: 0,
  quizId: '',
  userQuizzesResponses: {},
  postUserQuizzesResponses: [],
  questionnaireScore: {
    [AnswerType.CORRECT]: 0,
    [AnswerType.WRONG]: 0,
    [AnswerType.SKIPPED]: 0,
  },
  questionnaireData: [],
  freeQuizzes: [],
  quizStatus: {},
  quizProgress: 0,
  badgeAchieved: [],
}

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
    postUserQuizzesResponses: [],
    questionnaireScore: {
      [AnswerType.CORRECT]: 0,
      [AnswerType.WRONG]: 0,
      [AnswerType.SKIPPED]: 0,
    },
    questionnaireData: [],
    freeQuizzes: [],
    quizStatus: {},
    quizProgress: 0,
    badgeAchieved: [],
  }))
  .actions((self) => ({
    getQuizStatus: (quizId) => {
      return self.userQuizzesResponses[quizId] && self.userQuizzesResponses[quizId].status === SchoolQuizVideoFinalStatus.COMPLETED
        ? StatusType.COMPLETED
        : self.userQuizzesResponses[quizId] && self.userQuizzesResponses[quizId].status === SchoolQuizVideoFinalStatus.INCOMPLETED
          ? StatusType.RESUME
          : StatusType.STARTED
    },

    getQuizProgress: (quizId) => {
      if (self.userQuizzesResponses[quizId]) {
        const quizObj = self.rootStore.PokerSchoolStore.Courses.activeList.find((listObj) => listObj?.quizId === quizId)
        return (Object.keys(self.userQuizzesResponses[quizId].userAnswers).length / quizObj.questionCount) * 100
      }
      return 0
    },

    fetchQuestionnaire: flow(function* (screenId: string, quizId: string, quizType = 'freeQuiz') {
      try {
        self.quizId = quizId
        const params = [{ key: 'quizId', value: quizId }]
        let resp
        if (quizType === 'chapter') {
          resp = yield Api.getPokerSchoolChapterQuiz(params)
        } else {
          resp = yield Api.getPokerSchoolQuiz(params)
        }
        self.questionnaire = resp.msg.quiz
        self.totalQuestions = resp.msg.totalQuestions
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getPokerSchoolChapterFailed',
          sentryLogText: 'getPokerSchoolChapterQuiz|getPokerSchoolQuiz',
        })
      }
    }),

    fetchFreeQuizzes: flow(function* (screenId: string) {
      try {
        const resp = yield Api.getPokerSchoolFreeQuizzes()
        self.freeQuizzes = resp.msg.quizzes
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getPokerSchoolFreeQuizzesFailed',
          sentryLogText: 'getPokerSchoolFreeQuizzes',
        })
      }
    }),

    setUserQuizzesResponses(answers) {
      self.userQuizzesResponses[self.quizId] = {
        status: SchoolQuizVideoFinalStatus.INCOMPLETED,
        userAnswers: { ...self.userQuizzesResponses[self.quizId]?.userAnswers, ...answers },
      }
      self.userQuizzesResponses = { ...self.userQuizzesResponses }
    },

    getSchoolQuizzesStatus() {
      self.userQuizzesResponses = { ...self.rootStore.PokerSchoolStore.appQuizProgress, ...self.userQuizzesResponses }
    },

    clearQuizzesData() {
      Object.keys(initialState).forEach((key) => {
        self[key] = initialState[key]
      })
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
        self.questionnaire.forEach((question) => {
          if (userQuizResponses[question.questionId] && Object.keys(userQuizResponses[question.questionId]).length) {
            const userAnswersLength = Object.keys(userQuizResponses[question.questionId]).length
            const correctOptionsLength = Object.keys(question.correctOptions).length
            if (
              Object.keys(userQuizResponses[question.questionId]).every((optionId) => question.correctOptions[optionId]) &&
              userAnswersLength === correctOptionsLength
            ) {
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
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getPokerSchoolFreeQuizzesFailed',
          sentryLogText: 'getQuestionnaireScore',
        })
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

    postUserQuizzesResponsesData: () => {
      self.postUserQuizzesResponses = []
      Object.keys(self.userQuizzesResponses).forEach((quizId: string) => {
        self.postUserQuizzesResponses.push({
          componentId: quizId,
          componentType: SchoolItemType.QUIZ,
          progressData: {
            status:
              self.userQuizzesResponses[quizId].status === SchoolQuizVideoFinalStatus.COMPLETED
                ? self.userQuizzesResponses[quizId].status
                : SchoolQuizVideoFinalStatus.INCOMPLETED,
          },
          userAnswers: self.userQuizzesResponses[quizId].userAnswers,
        })
      })
    },

    postUserSchoolQuizProgress: flow(function* (screenId: string, payload: any) {
      try {
        const { msg } = yield Api.postUserSchoolProgress(payload)
        self.userQuizzesResponses[payload.bulkData[0].componentId] = {
          status:
            payload.bulkData[0].progressData.status === SchoolQuizVideoFinalStatus.COMPLETED
              ? SchoolQuizVideoFinalStatus.COMPLETED
              : self.userQuizzesResponses[payload.bulkData[0].componentId].status,
          userAnswers: { ...self.userQuizzesResponses[payload.bulkData[0].componentId].userAnswers },
        }
        self.userQuizzesResponses = { ...self.userQuizzesResponses }
        self.badgeAchieved = msg?.badgeAchieved
      } catch (error) {
        self.userQuizzesResponses[payload.bulkData[0].componentId] = {
          status: self.userQuizzesResponses[payload.bulkData[0].componentId].status,
          userAnswers: { ...self.userQuizzesResponses[payload.bulkData[0].componentId].userAnswers },
        }
        self.userQuizzesResponses = { ...self.userQuizzesResponses }
        self.rootStore.showApiError({
          error,
          defaultError: 'postUserSchoolQuizProgressFailed',
          sentryLogText: 'postUserSchoolQuizProgress',
        })
      }
    }),
  }))
