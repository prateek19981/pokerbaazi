import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../../services/account-api/network/api'
import { Sentry } from '@services'
import { userData as defaultUserData } from './school-feed-data'
import { withRootStore } from '../../../models/extensions/with-root-store'
import uniqBy from 'lodash/uniqBy'
const SchoolFeeds = types
  .model('SchoolFeedsStore', {}).extend(withRootStore)
  .volatile(() => ({
    feeds: [],
    feedFilters: [{ name: 'all', title: 'ALL', type: 'all' }],
    filteredFeedsData: [],
    totalRecords: 0,
    isUserDetailLoading: true,
  }))
  .actions(self => ({
    getFilters(feeds) {
      self.feedFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      let tempArray = []
      feeds.forEach(item => {
        if (item.gameType) {
          tempArray.push({ name: item.gameType.toLowerCase(), title: item.gameType, type: 'gameType' })
        }
        if (item.audience) {
          tempArray.push({ name: item.audience.toLowerCase(), title: item.audience, type: 'audience' })
        }
      })
      tempArray = uniqBy(tempArray, 'name')
      self.feedFilters.push(...tempArray)
    },

    getFilteredFeeds(filterName) {
      if (filterName === 'all') {
        self.filteredFeedsData = self.feeds
        return
      }
      self.filteredFeedsData = self.feeds.filter((item) => (item.gameType.toLowerCase() === filterName || item.audience.toLowerCase() === filterName))
    },
  }))
  .actions(self => ({

    fetchFeeds: flow(function* (screenId: string) {
      try {
        // self.feeds = []
        const { msg } = yield Api.getSchoolFeedDetails()
        self.feeds = msg

        self.getFilteredFeeds('all')
        // if (!details.length) {
        self.getFilters(self.feeds)
        // return null
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.winnerListFailed',
        }
        Sentry.log(`Fetch tournament winners list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        // return null
      }
    }),
  }))

export default SchoolFeeds
