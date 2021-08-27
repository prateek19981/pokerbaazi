import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './school-courses-data'
import { withRootStore } from '../../../models/extensions/with-root-store'
import uniqBy from 'lodash/uniqBy'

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
    filtersFreeLessons: [{ name: 'all', title: 'ALL', type: 'all' }],
    filterCourses: [{ name: 'all', title: 'ALL', type: 'all' }],
    filteredFreeLessonsData: [],
    filteredCoursesData: [],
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
    },

    getFilters(freeLessons) {
      self.filtersFreeLessons = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempArray = []
      freeLessons.forEach(item => {
        if (item.gameType) {
          tempArray.push({ name: item.gameType.toLowerCase(), title: item.gameType, type: 'gameType' })
        }
        if (item.audience) {
          tempArray.push({ name: item.audience.toLowerCase(), title: item.audience, type: 'audience' })
        }
      })
      tempArray = uniqBy(tempArray, 'name')
      self.filtersFreeLessons.push(...tempArray)
    },

    getCoursesFilters(courses) {
      self.filterCourses = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempArray = []
      courses.forEach(item => {
        if (item.type) {
          tempArray.push({ name: item.type.toLowerCase(), title: item.type, type: 'type' })
        }
      })
      tempArray = uniqBy(tempArray, 'name')
      self.filterCourses.push(...tempArray)
    },

    getFilterFreeLessons(filterName) {
      if (filterName === 'all') {
        self.filteredFreeLessonsData = self.freeLessons
        return
      }
      self.filteredFreeLessonsData = self.freeLessons.filter((item) => (item.gameType.toLowerCase() === filterName || item.audience.toLowerCase() === filterName))
    },

    getFilterCourses(courseFilterName) {
      if (courseFilterName === 'all') {
        self.filteredCoursesData = self.courses
        return
      }
      self.filteredCoursesData = self.courses.filter((item) => (item.type.toLowerCase() === courseFilterName))
    },

  }))
  .actions(self => ({
    fetchCoursesList: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolCourses()
        self.courses = msg
        self.getFilterCourses('all')
        // if (!details.length) {
        self.getCoursesFilters(self.courses)
        // }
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
        const { msg } = yield Api.getSchoolCourseDetails(params)
        self.IndividualCourseDetail = msg[0]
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

    fetchFreeLessons: flow(function* (screenId: string, details: any) {
      try {
        const { msg } = yield Api.getSchoolFreeLessons(details)
        self.freeLessons = msg
        self.getFilterFreeLessons('all')
        // if (!details.length) {
        self.getFilters(self.freeLessons)
        // }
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
