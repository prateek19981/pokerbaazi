import { flow, types } from 'mobx-state-tree'
import uniqBy from 'lodash/uniqBy'
import { Api } from '../../services/account-api'
import { withRootStore } from '../extensions/with-root-store'

const initialState = {
  feeds: [],
  feedFilters: [],
  filteredFeeds: [],
  totalRecords: 0,
}

export const PokerSchoolFeedsModel = types
  .model('PokerSchoolFeeds', {})
  .extend(withRootStore)
  .volatile(() => initialState)
  .actions((self) => ({
    getFeedsFilters(feeds) {
      let tempFilters = []
      self.feedFilters = [{ name: 'all', title: 'ALL', type: 'all' }]
      feeds.forEach((feed) => {
        if (feed?.gameType && feed?.gameType !== 'null') {
          tempFilters.push({
            name: feed.gameType.toLowerCase(),
            title: feed.gameType.toLowerCase() === 'holdem' ? "Texas Hold 'em" : feed.gameType,
            type: 'gameType',
          })
        }
        if (feed?.audience && feed?.audience !== 'null') {
          tempFilters.push({ name: feed.audience.toLowerCase(), title: feed.audience, type: 'audience' })
        }
        if (feed?.tags?.tag1 && feed?.tags?.tag1 !== 'null') {
          tempFilters.push({ name: feed.tags?.tag1?.toLowerCase(), title: feed.tags?.tag1, type: 'tags' })
        }
        if (feed?.tags?.tag2 && feed?.tags?.tag2 !== 'null') {
          tempFilters.push({ name: feed.tags?.tag2?.toLowerCase(), title: feed.tags?.tag2, type: 'tags' })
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
      filters.forEach((filter) => {
        tempFilters = [
          ...tempFilters,
          ...self.feeds.filter(
            (feed) =>
              feed?.gameType.toLowerCase() === filter ||
              feed?.audience.toLowerCase() === filter ||
              feed.tags?.tag1.toLowerCase() === filter ||
              feed.tags?.tag2.toLowerCase() === filter,
          ),
        ]
      })
      self.filteredFeeds = uniqBy(tempFilters, 'feedId')
    },
  }))
  .actions((self) => ({
    fetchFeeds: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getSchoolFeedDetails()
        self.feeds = msg.feeds
        self.getFilteredFeeds()
        self.getFeedsFilters(self.feeds)
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolFeedDetailsFailed', sentryLogText: 'getSchoolFeedDetails' })
      }
    }),

    clearFeedsData: () => {
      Object.keys(initialState).forEach((key) => {
        self[key] = initialState[key]
      })
    },
  }))
