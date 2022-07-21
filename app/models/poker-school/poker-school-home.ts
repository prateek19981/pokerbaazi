import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../extensions/with-root-store'
import { Logger } from '@baazi-games/rn-services-logger'

const initialState = {
  homeScreen: [],
  homeScreenLiveStreamHeader: '',
  homeScreenCoursesHeader: '',
  homeScreenFreeLessonsHeader: '',
  homeScreenQuizzesHeader: '',
  homeScreenBannersHeader: '',
  homeScreenFeedsHeader: '',
  homeScreenLiveStream: [],
  homeScreenCourses: [],
  homeScreenFreeLessons: [],
  homeScreenQuizzes: [],
  homeScreenBanners: [],
  homeScreenFeeds: [],
  homeScreenOrder: [],
  isPlaying: true
}

export const PokerSchoolHomeModel = types
  .model('PokerSchoolHome', {}).extend(withRootStore)
  .volatile(() => ({
    homeScreen: [],
    homeScreenLiveStreamHeader: '',
    homeScreenCoursesHeader: '',
    homeScreenFreeLessonsHeader: '',
    homeScreenQuizzesHeader: '',
    homeScreenBannersHeader: '',
    homeScreenFeedsHeader: '',
    homeScreenLiveStream: [],
    homeScreenCourses: [],
    homeScreenFreeLessons: [],
    homeScreenQuizzes: [],
    homeScreenBanners: [],
    homeScreenFeeds: [],
    homeScreenOrder: [],
    isPlaying: true
  }))
  .actions(self => ({
    fetchSchoolHomeScreen: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolHomeScreen()
        self.homeScreen = msg
        self.homeScreenLiveStream = msg.homeScreenLiveStream
        self.homeScreenCourses = msg.homeScreenCourses
        self.homeScreenFreeLessons = msg.homeScreenFreeLessons
        self.homeScreenQuizzes = msg.homeScreenQuizzes
        self.homeScreenBanners = msg.homeScreenBanners
        self.homeScreenFeeds = msg.homeScreenFeeds
        self.homeScreenLiveStreamHeader = msg.homeScreenLiveStreamHeader
        self.homeScreenCoursesHeader = msg.homeScreenCoursesHeader
        self.homeScreenFreeLessonsHeader = msg.homeScreenFreeLessonsHeader
        self.homeScreenQuizzesHeader = msg.homeScreenQuizzesHeader
        self.homeScreenBannersHeader = msg.homeScreenBannersHeader
        self.homeScreenFeedsHeader = msg.homeScreenFeedsHeader
        self.homeScreenOrder = msg.homeScreenOrder
        self.homeScreenOrder.splice(2, 0, 'userNameUpdateTile')
        const homeConfigSections = self.rootStore.AppStaticConfigStore.homeConfig?.sections
        homeConfigSections?.forEach((section) => {
          self.homeScreenOrder.splice(section.order, 0, section.itemsKey)
        })
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolHomeScreenFailed', sentryLogText: 'getSchoolHomeScreen' })
      }
    }),

    clearHomeData: () => {
      Object.keys(initialState).forEach(key => {
        self[key] = initialState[key]
      })
    },

    setPlayer: (player) => {
      self.isPlaying = player
    }
  }))
