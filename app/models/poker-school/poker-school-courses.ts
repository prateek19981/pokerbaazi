import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../extensions/with-root-store'
import uniqBy from 'lodash/uniqBy'

export const PokerSchoolCoursesModel = types
  .model('PokerSchoolCourses').extend(withRootStore)
  .volatile(() => ({
    courses: [],
    freeLessons: [],
    chapterDetails: [],
    individualCourseDetail: {
      courseId: '',
      name: '',
      description: '',
      type: '',
      thumbnail: '',
      chapterCount: 0,
      videoCount: 0,
      quizCount: 0,
      chapters: [],
    },
    videos: [],
    quiz: [],
    id: '',
    quizId: '',
    freeLessonFilters: [{ name: 'all', title: 'ALL', type: 'all' }],
    courseFilters: [{ name: 'all', title: 'ALL', type: 'all' }],
    filteredFreeLessonsData: [],
    filteredCoursesData: [],
    activeList: [],
    nextItem: {},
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
          self.videos.push(item)
        } else {
          self.quiz.push(item)
        }
      })
    },

    getFilters(freeLessons) {
      self.freeLessonFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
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
      self.freeLessonFilters.push(...tempArray)
    },

    getCoursesFilters(courses) {
      self.courseFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempArray = []
      courses.forEach(item => {
        if (item.type) {
          tempArray.push({ name: item.type.toLowerCase(), title: item.type, type: 'type' })
        }
      })
      tempArray = uniqBy(tempArray, 'name')
      self.courseFilters.push(...tempArray)
    },

    getFilterFreeLessons(filterName = ['all']) {
      let tempArray = []
      if (filterName[0] === 'all') {
        self.filteredFreeLessonsData = self.freeLessons
        return
      }
      filterName.forEach(filter => {
        tempArray = [...tempArray, ...self.freeLessons.filter((item) => (item.gameType.toLowerCase() === filter || item.audience.toLowerCase() === filter))]
      })
      self.filteredFreeLessonsData = uniqBy(tempArray, 'lessonId')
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
        self.individualCourseDetail = msg[0]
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
      }
    }),

    fetchFreeLessons: flow(function* (screenId: string, details: any) {
      try {
        const { msg } = yield Api.getSchoolFreeLessons(details)
        self.freeLessons = msg
        self.getFilterFreeLessons()
        self.getFilters(self.freeLessons)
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
        self.videos = []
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

    updateActiveVideoList(list) {
      self.activeList = list
    },

    getNextItemFromActiveList(currentItem) {
      console.log(currentItem, '1233')
      const currentItemIndex = self.activeList.findIndex(item => item.id === currentItem)
      console.log(currentItemIndex, 'currentItemIndex', self.activeList.length)
      self.nextItem = (currentItemIndex + 1 < self.activeList.length) ? self.activeList[currentItemIndex + 1] : null
    },

  }))
