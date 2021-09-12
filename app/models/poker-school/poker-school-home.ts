import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'
import { withRootStore } from '../extensions/with-root-store'

export const PokerSchoolHomeModel = types
  .model('PokerSchoolHome', {}).extend(withRootStore)
  .volatile(() => ({
    homeScreenOrder: [],
    homeScreen: [],
    homeScreenLiveStream: [],
    homeScreenCourses: [],
    homeScreenFreeLessons: [],
    homeScreenQuizzes: [],
    homeScreenBanners: [],
    homeScreenFeeds: [],
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    getHomeScreenSections: (homeScreenSections) => {
      homeScreenSections.forEach(sectionObj => Object.keys(sectionObj)
        .forEach(sectionKey => {
          if (sectionKey === 'LiveStream') {
            self.homeScreenLiveStream = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'Feeds') {
            self.homeScreenFeeds = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'courses') {
            self.homeScreenCourses = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'FreeLesson') {
            self.homeScreenFreeLessons = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'quiz') {
            self.homeScreenQuizzes = sectionObj[sectionKey].data || []
          } else if (sectionKey === 'Banner') {
            self.homeScreenBanners = sectionObj[sectionKey].data || []
          }
        })
      )
    },

    getHomeScreenSectionsOrder: (homeScreenSections) => {
      self.homeScreenOrder = []
      homeScreenSections.forEach(sectionList => Object.keys(sectionList)
        .forEach(section => {
          if (sectionList[section].data) {
            self.homeScreenOrder.push(section.toLowerCase())
          }
        }))
    }
  }))
  .actions(self => ({
    fetchSchoolHomeScreen: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolHomeScreen()
        self.homeScreen = msg
        self.getHomeScreenSections(msg.homeScreen.data)
        self.getHomeScreenSectionsOrder(msg.homeScreen.data)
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
