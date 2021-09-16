import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS, StatusType } from '@constants'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../extensions/with-root-store'
import uniqBy from 'lodash/uniqBy'

export const PokerSchoolCoursesModel = types
  .model('PokerSchoolCourses')
  .extend(withRootStore)
  .volatile(() => ({
    courses: [],
    freeLessons: [],
    chapterDetails: {},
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
    quizzes: [],
    id: '',
    freeLessonsFilters: [],
    coursesFilters: [],
    filteredFreeLessonsData: [],
    filteredCourses: [],
    activeList: [],
    quizType: '',
    currentItem: {},
    nextItem: {},
    videoStatus: {},
    isVideoCompleted: false,
    totalRecords: 0,
    isUserDetailLoading: true,
  })).views(self => ({
    getVideoStatus: (videoId) => {
      return !!(self.videoStatus[videoId] && self.videoStatus[videoId].status === 'completed')
    }
  }))
  .actions(self => ({

    getCoursesFilters(courses) {
      let tempFilters = []
      self.coursesFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      courses.forEach(course => {
        if (course.type) {
          tempFilters.push({ name: course.type.toLowerCase(), title: course.type, type: 'type' })
        }
      })
      tempFilters = uniqBy(tempFilters, 'name')
      self.coursesFilters.push(...tempFilters)
    },

    getFilteredCourses(filter = 'all') {
      if (filter === 'all') {
        self.filteredCourses = self.courses
        return
      }
      self.filteredCourses = self.courses.filter((course) => (course.type.toLowerCase() === filter))
    },

    getFilteredFreeLessons(filters = ['all']) {
      let tempFilters = []
      if (filters[0] === 'all') {
        self.filteredFreeLessonsData = self.freeLessons
        return
      }
      filters.forEach(filter => {
        tempFilters = [...tempFilters, ...self.freeLessons.filter((freeLesson) => (freeLesson.gameType.toLowerCase() === filter || freeLesson.audience.toLowerCase() === filter))]
      })
      self.filteredFreeLessonsData = uniqBy(tempFilters, 'lessonId')
    },

    getFreeLessonsFilters(freeLessons) {
      self.freeLessonsFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempFilters = []
      freeLessons.forEach(freeLesson => {
        if (freeLesson.gameType) {
          tempFilters.push({ name: freeLesson.gameType.toLowerCase(), title: freeLesson.gameType, type: 'gameType' })
        }
        if (freeLesson.audience) {
          tempFilters.push({ name: freeLesson.audience.toLowerCase(), title: freeLesson.audience, type: 'audience' })
        }
      })
      tempFilters = uniqBy(tempFilters, 'name')
      self.freeLessonsFilters.push(...tempFilters)
    },

    getSchoolVideosStatus() {
      self.videoStatus = self.rootStore.PokerSchoolStore.appVideoProgress
    },

  }))
  .actions(self => ({
    fetchCoursesList: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolCourses()
        self.courses = msg.courses
        self.getFilteredCourses()
        self.getCoursesFilters(self.courses)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch school courses list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchCoursesDetails: flow(function* (screenId: string, courseId: string) {
      const params = [
        { key: 'courseId', value: courseId },
      ]
      try {
        const { msg } = yield Api.getSchoolCourseDetails(params)
        self.individualCourseDetail = msg.course
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        self.isUserDetailLoading = false
        Sentry.log(`Fetch school courses details: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchFreeLessons: flow(function* (screenId: string, details: any) {
      try {
        const { msg } = yield Api.getSchoolFreeLessons(details)
        self.freeLessons = msg.freeLessons
        self.getFilteredFreeLessons()
        self.getFreeLessonsFilters(self.freeLessons)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch free lessons list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchChapterDetails: flow(function* (screenId: string, chapterId: string) {
      const params = [
        { key: 'chapterId', value: chapterId },
      ]
      try {
        self.videos = []
        self.quizzes = []
        const { msg } = yield Api.getSchoolChapterDetails(params)
        self.chapterDetails = msg.chapterDetails
        self.videos = msg.videos
        self.quizzes = msg.quizzes
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch school chapters details: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    setUserVideoViewedDuration(id, viewedDuration) {
      self.videoStatus[id] = {
        status: StatusType.STARTED,
        userViewed: { viewedDuration }
      }
    },

    postUserSchoolVideoProgress: flow(function* (screenId: string, payload: any) {
      try {
        self.isVideoCompleted = true
        yield Api.postUserSchoolProgress(payload)
        self.videoStatus[payload.componentId] = {
          status: 'completed'
        }
        self.videoStatus = { ...self.videoStatus }
        self.isVideoCompleted = false
      } catch (error) {
        self.isVideoCompleted = false
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.postUserDataFailed',
        }
        Sentry.log(`Post user data failed error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    updateActiveVideoList(list, quizType = 'none') {
      self.activeList = list
      self.quizType = quizType
    },

    getNextItemFromActiveList(currentItemId) {
      const currentItemIndex = self.activeList.findIndex(item => item.id === currentItemId)
      self.nextItem = (currentItemIndex + 1 < self.activeList.length) ? self.activeList[currentItemIndex + 1] : self.activeList[currentItemIndex]
    },

    getCurrentItemFromActiveList(currentItemId) {
      const currentItem = self.activeList.find(item => item.id === currentItemId)
      if (currentItem.type === 'video') {
        self.currentItem = currentItem
      }
      return currentItem
    },

    getWatchNowItem() {
      return self.videos.find(video => self.videoStatus[video.id]?.status !== 'completed')
    }

  }))
