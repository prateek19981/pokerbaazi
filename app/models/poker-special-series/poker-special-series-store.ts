import { types, flow } from 'mobx-state-tree'
import { config } from '@config'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

const specialSeriesConfig = {
  '1': {
    key: 'APP_SPECIAL_SERIES',
    prefix: 'SpecialSeries'
  },
  '2': {
    key: 'APP_IMPS_SERIES',
    prefix: 'ImpsSeries'
  }
}

export const PokerSpecialSeriesModel = types
  .model('PokerSpecialSeries')
  .volatile(self => ({
    tabsInfo: null,
    isLoading: true,
    seriesId: null
  }))
  .views(self => ({
    get seriesKey() {
      return self.seriesId ? specialSeriesConfig[self.seriesId]?.key : ''
    },
    get prefix() {
      return self.seriesId ? specialSeriesConfig[self.seriesId]?.prefix : ''
    },
    get isNPS() {
      return self.seriesId === '1'
    },
    get isIMPS() {
      return self.seriesId === '2'
    }

  }))
  .actions(self => ({
    setLoading: loading => {
      self.isLoading = loading
    },
  }))
  .actions(self => ({
    fetchSpecialSeries: flow(function*(specialSeriesId: string|number) {
      const apiConfigKey = specialSeriesConfig[specialSeriesId].key
      try {
        const resp = yield Api.getAppSpecialSeries(apiConfigKey)
        const response = resp.msg
        self.seriesId = specialSeriesId
        self.tabsInfo = response.response.data
        self.setLoading(false)
      } catch (err) {
        self.setLoading(false)
        Sentry.log(`Fetch special series: ${err}`)
      }
    }),
  }))
