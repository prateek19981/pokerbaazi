import { flow, types } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'
import { withRootStore } from '../extensions/with-root-store'
import uniqBy from 'lodash/uniqBy'

export const PokerSchoolFeedsModel = types
  .model('PokerSchoolFeeds', {}).extend(withRootStore)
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

    getFilteredFeeds(filterName = ['all']) {
      let tempArray = []
      if (filterName[0] === 'all') {
        self.filteredFeedsData = self.feeds
        return
      }
      filterName.forEach(filter => {
        tempArray = [...tempArray, ...self.feeds.filter((item) => (item.gameType.toLowerCase() === filter || item.audience.toLowerCase() === filter))]
      })
      self.filteredFeedsData = uniqBy(tempArray, 'feedId')
    },
  }))
  .actions(self => ({

    fetchFeeds: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolFeedDetails()
        self.feeds = msg
        self.getFilteredFeeds()
        self.getFilters(self.feeds)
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
