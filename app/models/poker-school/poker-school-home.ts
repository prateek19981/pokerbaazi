import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'
import { withRootStore } from '../extensions/with-root-store'

export const PokerSchoolHomeModel = types
  .model('PokerSchoolHome', {}).extend(withRootStore)
  .volatile(() => ({
    homeScreen: [],
    homeScreenLiveStream: [],
    homeScreenCourses: [],
    homeScreenFreeLessons: [],
    homeScreenQuizzes: [],
    homeScreenBanners: [],
    homeScreenFeeds: [],
    homeScreenOrder: [],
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
        self.homeScreenOrder = msg.homeScreenOrder
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch school home screen data: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),
  }))
