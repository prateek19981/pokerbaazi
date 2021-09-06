import { flow, types } from 'mobx-state-tree'
import uniqBy from 'lodash/uniqBy'

import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'
import { withRootStore } from '../extensions/with-root-store'

export const PokerSchoolFeedsModel = types
  .model('PokerSchoolFeeds', {}).extend(withRootStore)
  .volatile(() => ({
    feeds: [],
    feedFilters: [],
    filteredFeeds: [],
    totalRecords: 0,
  }))
  .actions(self => ({
    getFeedsFilters(feeds) {
      let tempFilters = []
      self.feedFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      feeds.forEach(feed => {
        if (feed.gameType) {
          tempFilters.push({ name: feed.gameType.toLowerCase(), title: feed.gameType, type: 'gameType' })
        }
        if (feed.audience) {
          tempFilters.push({ name: feed.audience.toLowerCase(), title: feed.audience, type: 'audience' })
        }
      })
      tempFilters = uniqBy(tempFilters, 'name')
      self.feedFilters.push(...tempFilters)
    },

    getFilteredFeeds(filters = ['all']) {
      let tempFilters = []
      if (filters[0] === 'all') {
        self.filteredFeeds = self.feeds
        return
      }
      filters.forEach(filter => {
        tempFilters = [...tempFilters, ...self.feeds.filter((feed) => (feed.gameType.toLowerCase() === filter || feed.audience.toLowerCase() === filter))]
      })
      self.filteredFeeds = uniqBy(tempFilters, 'feedId')
    },
  }))
  .actions(self => ({

    fetchFeeds: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolFeedDetails()
        self.feeds = msg.feeds
        self.getFilteredFeeds()
        self.getFeedsFilters(self.feeds)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerSchoolApi.getDetailsFailed',
        }
        Sentry.log(`Fetch school feeds list: ${{ error: snackbarData, id: screenId }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),
  }))
