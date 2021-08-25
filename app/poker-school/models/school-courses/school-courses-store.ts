import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './school-courses-data'
import { withRootStore } from '../../../models/extensions/with-root-store'

const SchoolCourses = types
  .model('SchoolCoursesStore', {}).extend(withRootStore)
  .volatile(() => ({
    courses: [],
    freeLessons: [],
    chapterDetails: [],
    IndividualCourseDetail: {
      courseId: '',
      name: '',
      description: '',
      type: '',
      thumbnail: '',
      chapterCount: 0,
      videoCount: 0,
      quizCount: 0,
      chapter: [],
    },
    video: [],
    quiz: [],
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    updateCourseDetailData: (data) => {
      self.chapterDetails = data
    },
  }))
  .actions(self => ({
    getVideoQuiz: (videoQuizData) => {
      videoQuizData.forEach(item => {
        if (item.type === 'video') {
          self.video.push(item)
        } else {
          self.quiz.push(item)
        }
      })
    }
  }))
  .actions(self => ({

    fetchCoursesList: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolCourses()
        self.courses = msg
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchCoursesDetails: flow(function* (screenId: string, courseId: string) {
      const params = [
        { key: 'courseId', value: courseId },
      ]
      try {
        // self.courseDetail = IndividualCourse
        // self.isUserDetailLoading = true
        const { msg } = yield Api.getSchoolCourseDetails(params)
        self.IndividualCourseDetail = msg[0]
        // console.log(self.IndividualCourseDetail, 'gggg')
        // if (msg) {
        //   self.updateWinnerUserData(winnerUserData)
        // } else if (!noToaster) {
        //   self.rootStore.ToasterStore.showSnackbar({
        //     id: screenId,
        //     status: SNACKBAR_STATUS.ERROR,
        //     error: 'accountApi.winnerDataFailed',
        //   })
        // }
        // self.isUserDetailLoading = false
        return self.IndividualCourseDetail
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerDataFailed',
        }
        self.isUserDetailLoading = false
        self.isUserDetailLoading = false
        Sentry.log(`Fetch tournament winners profile details: ${{ error: snackbarData, id: screenId }}`)
        // !noToaster && self.rootStore.ToasterStore.showSnackbar(snackbarData)
        return defaultUserData
      }
    }),

    // fetchChapterList: flow(function* (screenId: string) {
    //   try {
    //     self.courses = courseData
    //   } catch (e) {
    //     const snackbarData = {
    //       id: screenId,
    //       status: SNACKBAR_STATUS.ERROR,
    //       error: 'accountApi.winnerListFailed',
    //     }
    //     Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
    //     self.rootStore.ToasterStore.showSnackbar(snackbarData)
    //   }
    // }),

    fetchFreeLessons: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolFreeLessons()
        self.freeLessons = msg
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchChapterDetails: flow(function* (screenId: string, chapterId: string) {
      const params = [
        { key: 'chapterId', value: chapterId },
      ]
      try {
        self.video = []
        self.quiz = []
        const { msg } = yield Api.getSchoolChapterDetails(params)
        self.chapterDetails = msg[0]
        self.getVideoQuiz(msg[0].videoAndQuiz)
      } catch (e) {
        console.log(e, 'e')
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),
  }))

export default SchoolCourses
