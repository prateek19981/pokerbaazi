import { flow, types } from 'mobx-state-tree'
import uniqBy from 'lodash/uniqBy'

import { SNACKBAR_STATUS } from '@constants'
import { formatHMSToSec, formatStringToHHMMSS, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { Api } from '../../services/account-api'
import { withRootStore } from '../extensions/with-root-store'
import { ChapterDetailsTabs, SchoolItemType, SchoolQuizVideoFinalStatus } from '../../constants/school.constants'

const initialState = {
  courses: [],
  learningCoursesObj: {},
  learningCourses: [],
  learningCoursesDetails: {},
  learningCoursesChapterDetails: {},
  freeLessons: [],
  chapterDetails: {},
  chapterTabs: [],
  courseDetails: { courseId: null, name: '' },
  courseChapterDetails: [],
  currentCourseId: '',
  individualCourseDetail: {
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
  watchedVideoData: {},
  videos: [],
  quizzes: [],
  id: '',
  freeLessonsFilters: [],
  coursesFilters: [],
  filteredFreeLessonsData: [],
  filteredCourses: [],
  resetFilters: false,
  activeList: [],
  quizType: '',
  currentItem: {},
  nextItem: {},
  videoStatus: {},
  postVideoStatus: [],
  isVideoCompleted: false,
  totalRecords: 0,
  ratings: {
    individualRating: 0,
    globalRating: 0,
    videoId: '',
  },
  starRating: { 1: false, 2: false, 3: false, 4: false, 5: false },
  ratingSubmitting: false,
  userLastSeenCoursesVideo: {},
  userLastSeenCoursesVideoData: [],
  badgeAchieved: [],
}

export const PokerSchoolCoursesModel = types
  .model('PokerSchoolCourses')
  .extend(withRootStore)
  .volatile(() => ({
    courses: [],
    learningCoursesObj: {},
    learningCourses: [],
    learningCoursesDetails: {},
    learningCoursesChapterDetails: {},
    freeLessons: [],
    chapterDetails: {},
    chapterTabs: [],
    courseDetails: { courseId: null, name: '' },
    courseChapterDetails: [],
    currentCourseId: '',
    individualCourseDetail: {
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
    watchedVideoData: {},
    videos: [],
    quizzes: [],
    id: '',
    freeLessonsFilters: [],
    coursesFilters: [],
    filteredFreeLessonsData: [],
    filteredCourses: [],
    resetFilters: false,
    activeList: [],
    quizType: '',
    currentItem: {},
    nextItem: {},
    videoStatus: {},
    postVideoStatus: [],
    isVideoCompleted: false,
    totalRecords: 0,
    ratings: {
      individualRating: 0,
      globalRating: 0,
      videoId: '',
    },
    starRating: { 1: false, 2: false, 3: false, 4: false, 5: false },
    ratingSubmitting: false,
    userLastSeenCoursesVideo: {},
    userLastSeenCoursesVideoData: [],
    badgeAchieved: [],
  }))
  .actions((self) => ({
    getCoursesFilters(courses) {
      let tempFilters = []
      self.coursesFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      courses.forEach((course) => {
        if (course?.type !== 'null') {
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
      self.filteredCourses = self.courses.filter((course) => course.type.toLowerCase() === filter)
    },

    getFilteredFreeLessons(filters = ['all']) {
      let tempFilters = []
      if (filters[0] === 'all') {
        self.filteredFreeLessonsData = self.freeLessons
        return
      }
      filters.forEach((filter) => {
        tempFilters = [
          ...tempFilters,
          ...self.freeLessons.filter(
            (freeLesson) => freeLesson.gameType.toLowerCase() === filter || freeLesson.audience.toLowerCase() === filter,
          ),
        ]
      })
      self.filteredFreeLessonsData = uniqBy(tempFilters, 'lessonId')
    },

    getFreeLessonsFilters(freeLessons) {
      self.freeLessonsFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempFilters = []
      freeLessons.forEach((freeLesson) => {
        if (freeLesson?.gameType !== 'null') {
          tempFilters.push({
            name: freeLesson.gameType.toLowerCase(),
            title: freeLesson.gameType.toLowerCase() === 'holdem' ? "Texas Hold 'em" : freeLesson.gameType,
            type: 'gameType',
          })
        }
        if (freeLesson?.audience !== 'null') {
          tempFilters.push({ name: freeLesson.audience.toLowerCase(), title: freeLesson.audience, type: 'audience' })
        }
      })
      tempFilters = uniqBy(tempFilters, 'name')
      self.freeLessonsFilters.push(...tempFilters)
    },

    fetchVideoRating: flow(function* (screenId: string, videoId: string) {
      const params = [{ key: 'videoId', value: videoId }]
      try {
        const { msg } = yield Api.getSchoolVideoRating(params)
        self.ratings = msg.ratingsData
        for (let i = 1; i <= 5; i++) {
          self.starRating[i] = i <= self.ratings.individualRating
        }
        return self.starRating
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getVideoRatingFailed', sentryLogText: 'getVideoRating' })
        return self.starRating
      }
    }),

    postUserLastSeenCoursesVideoBulkData: flow(function* () {
      try {
        self.userLastSeenCoursesVideoData = []
        Object.keys(self.userLastSeenCoursesVideo).forEach((courseId: string) => {
          self.userLastSeenCoursesVideoData.push({
            componentId: self.userLastSeenCoursesVideo[courseId].videoId,
            componentType: SchoolItemType.VIDEO,
            progressData: {
              status:
                self.videoStatus[self.userLastSeenCoursesVideo[courseId].videoId]?.status === SchoolQuizVideoFinalStatus.COMPLETED
                  ? self.videoStatus[self.userLastSeenCoursesVideo[courseId].videoId].status
                  : SchoolQuizVideoFinalStatus.INCOMPLETED,
              watchedTime: self.videoStatus[self.userLastSeenCoursesVideo[courseId].videoId]?.watchedTime
                ? self.videoStatus[self.userLastSeenCoursesVideo[courseId].videoId]?.watchedTime
                : null,
            },
          })
        })

        const payload = {
          LastSeenData: [...self.userLastSeenCoursesVideoData],
        }
        if (payload.LastSeenData.length) yield Api.postLastSeenCourseComponent(payload)
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'postUserLastSeenCoursesVideoBulkDataFailed',
          sentryLogText: 'postUserLastSeenCoursesVideoBulkData',
        })
      }
    }),
  }))
  .actions((self) => ({
    getSchoolVideosStatus: () => {
      self.videoStatus = { ...self.rootStore.PokerSchoolStore.appVideoProgress, ...self.videoStatus }
    },

    getVideoStatus: (videoId) => {
      return !!(self.videoStatus[videoId] && self.videoStatus[videoId].status === SchoolQuizVideoFinalStatus.COMPLETED)
    },

    setUserVideoWatchedDuration(videoId, watchedDuration) {
      self.videoStatus[videoId] = {
        status: self.videoStatus[videoId]?.status
          ? self.videoStatus[videoId].status === SchoolQuizVideoFinalStatus.COMPLETED
            ? SchoolQuizVideoFinalStatus.COMPLETED
            : SchoolQuizVideoFinalStatus.INCOMPLETED
          : SchoolQuizVideoFinalStatus.INCOMPLETED,
        watchedTime: watchedDuration,
      }
      self.videoStatus = { ...self.videoStatus }
    },

    getVideoProgress: (videoId) => {
      if (self.videoStatus[videoId]) {
        if (self.videoStatus[videoId].status && self.videoStatus[videoId].status === SchoolQuizVideoFinalStatus.COMPLETED) return 100
        const videoObj = self.activeList.find((listObj) => listObj?.id === videoId)
        return Math.round(
          (formatHMSToSec(self.videoStatus[videoId].watchedTime) / formatHMSToSec(formatStringToHHMMSS(videoObj.duration))) * 100,
        )
      }
      return 0
    },

    getUserWatchedDuration: (videoId) => {
      const videoObj = self.activeList.find((listObj) => listObj?.id === videoId)
      if (self.videoStatus[videoId]?.watchedTime) {
        if (self.videoStatus[videoId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
          if (formatHMSToSec(self.videoStatus[videoId].watchedTime) < formatHMSToSec(formatStringToHHMMSS(videoObj.duration)) - 20) {
            return formatHMSToSec(self.videoStatus[videoId]?.watchedTime)
          } else {
            return formatHMSToSec(self.videoStatus[videoId]?.watchedTime) - 20
          }
        }
        return formatHMSToSec(self.videoStatus[videoId]?.watchedTime)
      }
      return 0
    },

    fetchCoursesList: flow(function* () {
      try {
        const { msg } = yield Api.getSchoolCourses()
        self.courses = msg.courses
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolCoursesFailed', sentryLogText: 'getSchoolCourses' })
      }
    }),

    fetchSchoolLearningList: flow(function* () {
      try {
        const { msg } = yield Api.getSchoolLearningDetails()
        self.learningCoursesObj = msg.courseDetails
        self.learningCoursesDetails = msg.courseDetails
        self.learningCoursesChapterDetails = msg.courseChapterDetails
        self.learningCourses = Object.values(msg.courseDetails)
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolLearningFailed', sentryLogText: 'getSchoolCourses' })
      }
    }),

    getCourseProgress: (courseId) => {
      if (!self.rootStore.PokerSchoolStore.courseProgress[courseId]) return 0
      const courseObj = self.learningCourses.find((course) => course.courseId === courseId)
      let completedCourseDuration = 0
      self.learningCoursesChapterDetails[courseId].forEach((chapterObj) => {
        if (self.videoStatus[chapterObj.id] && chapterObj.type === SchoolItemType.VIDEO) {
          if (self.videoStatus[chapterObj.id]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
            completedCourseDuration = completedCourseDuration + formatHMSToSec(formatStringToHHMMSS(chapterObj.duration))
          } else if (self.videoStatus[chapterObj.id]?.watchedTime) {
            completedCourseDuration = completedCourseDuration + formatHMSToSec(self.videoStatus[chapterObj.id]?.watchedTime)
          }
        }
      })
      const courseProgress = Math.round((completedCourseDuration / courseObj.totalVideoDuration) * 100)
      return courseProgress > 100 ? 100 : courseProgress
    },

    getVideoToBePlayed: (courseId) => {
      const chapterDetail = self.learningCoursesChapterDetails[courseId]
      const lastSeenVideo = self.userLastSeenCoursesVideo[courseId]
      const videoIndex = chapterDetail.findIndex((chapterObj) => {
        return chapterObj.id === lastSeenVideo?.videoId
      })
      if (videoIndex !== -1) {
        return lastSeenVideo.videoId
      }
      return chapterDetail.find((chapterObj) => chapterObj.type === SchoolItemType.VIDEO).id
    },

    updateLearningCourseDetails: () => {
      self.learningCoursesDetails = self.learningCoursesObj
    },

    updateCurrentCourseId: (courseId: string) => {
      self.currentCourseId = courseId
    },

    fetchCourseDetails: flow(function* (screenId: string, courseId: string) {
      const params = [{ key: 'courseId', value: courseId }]
      try {
        const { msg } = yield Api.getSchoolCourseDetails(params)
        self.courseChapterDetails = msg.courseChapterDetails
        self.courseDetails = msg.courseDetails
        self.activeList = msg.courseChapterDetails
        self.quizType = 'chapter'
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolCourseDetailsFailed', sentryLogText: 'getSchoolCourseDetails' })
      }
    }),

    fetchCoursesChaptersDetails: flow(function* (screenId: string, courseId: string) {
      const params = [{ key: 'courseId', value: courseId }]
      try {
        const { msg } = yield Api.getSchoolCoursesChaptersDetails(params)
        self.individualCourseDetail = msg.course
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getSchoolCoursesChaptersDetailsFailed',
          sentryLogText: 'getSchoolCoursesChaptersDetails',
        })
      }
    }),

    fetchFreeLessons: flow(function* (screenId: string, details: any) {
      try {
        const { msg } = yield Api.getSchoolFreeLessons(details)
        self.freeLessons = msg.freeLessons
        self.getFilteredFreeLessons()
        self.getFreeLessonsFilters(self.freeLessons)
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolFreeLessonsFailed', sentryLogText: 'getSchoolFreeLessons' })
      }
    }),

    fetchChapterDetails: flow(function* (screenId: string, chapterId: string) {
      const params = [{ key: 'chapterId', value: chapterId }]
      try {
        self.videos = []
        self.quizzes = []
        self.chapterTabs = []
        const { msg } = yield Api.getSchoolChapterDetails(params)
        self.chapterDetails = msg.chapterDetails
        self.videos = msg.videos
        self.quizzes = msg.quizzes
        if (self.videos.length > 0) self.chapterTabs.push({ name: ChapterDetailsTabs.VIDEOS })
        if (self.quizzes.length > 0) self.chapterTabs.push({ name: ChapterDetailsTabs.QUIZ })
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolChapterDetailsFailed', sentryLogText: 'getSchoolChapterDetails' })
      }
    }),

    getWatchedVideos: flow(function* () {
      const watchedVideoData = {}
      try {
        self.rootStore.PokerSchoolStore.appProgress.userProgress.forEach((i) => {
          watchedVideoData[i.chapterProgress[0].chapterId] = {
            watchedVideoIds: i.chapterProgress[0].videoProgress.map((_) => _.videoId),
          }
        })

        let currentChapterId = null
        let watchedVideoId = []
        for (let i = 0; i < self.individualCourseDetail.chapter.length; i++) {
          const temp = watchedVideoData[self.individualCourseDetail.chapter[i].chapterId]?.watchedVideoIds?.length
          if (temp) {
            if (temp === self.individualCourseDetail.chapter[i].videoCount) {
              // do nothing
            } else {
              currentChapterId = self.individualCourseDetail.chapter[i].chapterId
              watchedVideoId = watchedVideoData[self.individualCourseDetail.chapter[i].chapterId].watchedVideoIds
              break
            }
          } else {
            currentChapterId = self.individualCourseDetail.chapter[i].chapterId
            break
          }
        }
        const params = [{ key: 'chapterId', value: currentChapterId ?? self.individualCourseDetail.chapter[0].chapterId }]
        const { msg } = yield Api.getSchoolChapterDetails(params)
        self.chapterDetails = msg.chapterDetails
        self.quizType = 'chapter'
        return msg.videos.filter((video) => !watchedVideoId.includes(video.videoId))[0]
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolChapterDetailsFailed', sentryLogText: 'getSchoolChapterDetails' })
      }
    }),

    postUserVideoTimeElapsedData: () => {
      self.postVideoStatus = []
      Object.keys(self.videoStatus).forEach((videoId: string) => {
        self.postVideoStatus.push({
          componentId: videoId,
          componentType: SchoolItemType.VIDEO,
          progressData: {
            status:
              self.videoStatus[videoId].status === SchoolQuizVideoFinalStatus.COMPLETED
                ? self.videoStatus[videoId].status
                : SchoolQuizVideoFinalStatus.INCOMPLETED,
            watchedTime: self.videoStatus[videoId].watchedTime,
          },
        })
      })
    },

    postUserSchoolVideoProgress: flow(function* (screenId: string, payload: any) {
      try {
        self.isVideoCompleted = true
        self.badgeAchieved = []
        const { msg } = yield Api.postUserSchoolProgress(payload)
        self.videoStatus[payload.bulkData[0].componentId] = {
          status:
            payload.bulkData[0].progressData.status === SchoolQuizVideoFinalStatus.COMPLETED
              ? SchoolQuizVideoFinalStatus.COMPLETED
              : self.videoStatus[payload.bulkData[0].componentId].status,
          watchedTime: self.videoStatus[payload.bulkData[0].componentId].watchedTime,
        }
        self.videoStatus = { ...self.videoStatus }
        self.badgeAchieved = msg?.badgeAchieved
        self.isVideoCompleted = false
      } catch (error) {
        self.videoStatus[payload.bulkData[0].componentId] = {
          status: self.videoStatus[payload.bulkData[0].componentId].status,
          watchedTime: self.videoStatus[payload.bulkData[0].componentId].watchedTime,
        }
        self.videoStatus = { ...self.videoStatus }
        self.isVideoCompleted = false
        self.rootStore.showApiError({
          error,
          defaultError: 'postUserSchoolVideoProgressFailed',
          sentryLogText: 'postUserSchoolVideoProgress',
        })
      }
    }),

    updateActiveList(list, quizType = 'none') {
      self.activeList = list
      self.quizType = quizType
    },

    getNextItemFromActiveList(currentItemId) {
      const currentItemIndex = self.activeList.findIndex((item) => item.id === currentItemId)
      if (currentItemIndex + 1 < self.activeList.length) {
        if (self.activeList[currentItemIndex + 1].chapterNumber) {
          self.nextItem = self.activeList[currentItemIndex + 2]
        } else {
          self.nextItem = self.activeList[currentItemIndex + 1]
        }
      } else {
        self.nextItem =
          self.activeList.find(
            (item) =>
              (item?.type === SchoolItemType.VIDEO && self.videoStatus[item.id]?.status !== SchoolQuizVideoFinalStatus.COMPLETED) ||
              (item?.type === SchoolItemType.QUIZ &&
                self.rootStore.PokerSchoolStore.Quiz.userQuizzesResponses[item.id]?.status !== SchoolQuizVideoFinalStatus.COMPLETED),
          ) ?? self.activeList[currentItemIndex]
      }
    },

    getCurrentItemFromActiveList(currentItemId) {
      const currentItem = self.activeList.find((item) => item.id === currentItemId)
      if (currentItem.type === SchoolItemType.VIDEO) {
        self.currentItem = currentItem
      }
      return currentItem
    },

    postVideoRating: flow(function* (screenId: string, payload: any) {
      try {
        self.ratingSubmitting = true
        yield Api.postSchoolVideoRating(payload)
        yield self.fetchVideoRating(screenId, payload.videoId)
        self.ratingSubmitting = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'pokerSchoolApi.updateRatingSuccess',
        })
        return true
      } catch (error) {
        self.ratingSubmitting = false
        self.rootStore.showApiError({ error, defaultError: 'postVideoRatingFailed', sentryLogText: 'postVideoRating' })
        return false
      }
    }),

    setUserLastSeenCoursesVideo: (courseId, videoId) => {
      if (self.userLastSeenCoursesVideo[courseId]?.videoId === videoId) return
      self.userLastSeenCoursesVideo[courseId] = { videoId }
      self.postUserLastSeenCoursesVideoBulkData()
    },

    getSchoolLastSeenCoursesVideo() {
      self.userLastSeenCoursesVideo = { ...self.userLastSeenCoursesVideo, ...self.rootStore.PokerSchoolStore.appLastSeenCoursesComponent }
    },

    checkIfCourseCompleted(courseId, ScreenId) {
      let videoCount = 0
      let quizCount = 0
      let completedVideoCount = 0
      let completedQuizCount = 0
      if (ScreenId === 'PokerSchoolLearning') {
        self.learningCoursesChapterDetails[courseId].forEach((chapterObj) => {
          if (chapterObj.type === SchoolItemType.VIDEO) videoCount = videoCount + 1
          if (chapterObj.type === SchoolItemType.QUIZ) quizCount = quizCount + 1
          if (self.videoStatus[chapterObj.id] && chapterObj.type === SchoolItemType.VIDEO) {
            if (self.videoStatus[chapterObj.id]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
              completedVideoCount = completedVideoCount + 1
            }
          } else if (self.rootStore.PokerSchoolStore.Quiz.userQuizzesResponses[chapterObj.id] && chapterObj.type === SchoolItemType.QUIZ) {
            if (self.rootStore.PokerSchoolStore.Quiz.userQuizzesResponses[chapterObj.id]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
              completedQuizCount = completedQuizCount + 1
            }
          }
        })
        if (videoCount === completedVideoCount && quizCount === completedQuizCount) {
          trackEventCleverTap(TRACK_EVENTS.POKER_SCHOOL_COURSE_COMPLETED, self.rootStore.AuthStore, {
            completedCourseId: self.learningCoursesObj[courseId].courseId,
            completedCourseName: self.learningCoursesObj[courseId].name,
          })
        }
      } else if (ScreenId === 'PokerSchoolChapter' || ScreenId === 'PokerSchoolIndividualCourse') {
        self.courseChapterDetails.forEach((course) => {
          if (course.type === SchoolItemType.VIDEO) videoCount = videoCount + 1
          if (course.type === SchoolItemType.QUIZ) quizCount = quizCount + 1
          if (self.videoStatus[course.id] && course.type === SchoolItemType.VIDEO) {
            if (self.videoStatus[course.id]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
              completedVideoCount = completedVideoCount + 1
            }
          } else if (self.rootStore.PokerSchoolStore.Quiz.userQuizzesResponses[course.id] && course.type === SchoolItemType.QUIZ) {
            if (self.rootStore.PokerSchoolStore.Quiz.userQuizzesResponses[course.id]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
              completedQuizCount = completedQuizCount + 1
            }
          }
        })
        if (videoCount === completedVideoCount && quizCount === completedQuizCount) {
          trackEventCleverTap(TRACK_EVENTS.POKER_SCHOOL_COURSE_COMPLETED, self.rootStore.AuthStore, {
            completedCourseId: self.courseDetails.courseId,
            completedCourseName: self.courseDetails.name,
          })
        }
      }
    },

    clearVideosData() {
      Object.keys(initialState).forEach((key) => {
        self[key] = initialState[key]
      })
    },

    resetRating: () => {
      self.ratings = {
        individualRating: 0,
        globalRating: 0,
        videoId: '',
      }
      self.starRating = { 1: false, 2: false, 3: false, 4: false, 5: false }
    },

    resetCurrentItem: () => {
      self.currentItem = {}
    },

    resetFreeLessons: () => {
      self.freeLessonsFilters = []
      self.filteredFreeLessonsData = []
      self.freeLessons = []
    },

    resetChapterDetails: () => {
      self.chapterDetails = {}
      self.chapterTabs = []
      self.courseChapterDetails = []
      self.courseDetails = { courseId: null, name: '' }
      self['individualCourseDetail'] = initialState['individualCourseDetail']
    },

    resetCourseFilters: () => {
      self.resetFilters = !self.resetFilters
    },

    resetLearningList: () => {
      self.learningCoursesDetails = {}
    },

    resetCurrentCourseId: () => {
      self.currentCourseId = ''
    },
  }))
