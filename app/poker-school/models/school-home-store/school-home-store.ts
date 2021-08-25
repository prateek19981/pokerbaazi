import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './school-home-data'
import { withRootStore } from '../../../models/extensions/with-root-store'

export enum StatusType {
  COMPLETED = 'View Results',
  RESUME = 'Resume Quiz',
  STARTED = 'Start Quiz'
}

const SchoolHome = types
  .model('SchoolHomeStore', {}).extend(withRootStore)
  .volatile(() => ({
    homeOrder: [],
    home: [],
    homeLiveStream: [],
    homeCourses: [],
    homeFreeLessons: [],
    homeQuizzes: [],
    homeBanners: [],
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    getSections: (homeScreenData) => {
      homeScreenData.forEach(item1 => Object.keys(item1)
        .forEach(item2 => {
          if (item2 === 'LiveStream') {
            self.homeLiveStream = item1[item2]
          } else if (item2 === 'courses') {
            self.homeCourses = item1[item2]
          } else if (item2 === 'FreeLesson') {
            self.homeFreeLessons = item1[item2]
          } else if (item2 === 'quiz') {
            self.homeQuizzes = item1[item2]
          } else if (item2 === 'Banner') {
            self.homeBanners = item1[item2]
          }
        })
      )
    },

    getHomeOrder: (homeScreenData) => {
      self.homeOrder = []
      homeScreenData.forEach(item1 => Object.keys(item1)
        .forEach(item2 => self.homeOrder.push(item2.toLowerCase())))
    }
  }))
  .actions(self => ({
    fetchHomeData: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolHomeData()
        self.home = msg
        self.getSections(msg)
        self.getHomeOrder(msg)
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
export default SchoolHome
