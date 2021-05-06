import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getFormattedDate, getMillis, Storage } from '@utils'
import { Sentry } from '@services'
export const PokerSpecialSeriesModel = types
  .model('PokerSpecialSeries')
  .volatile(self => ({
    tabsInfo: null,
    isLoading: true,
  }))
  .actions(self => ({
    setLoading: loading => {
      self.isLoading = loading
    },
  }))
  .actions(self => ({
    fetchSpecialSeries: flow(function*() {
      const instance = axios.create({
        baseURL: config.APP_SPECIAL_SERIES.baseUrl,
        timeout: config.APP_SPECIAL_SERIES.timeout,
        headers: { 'Cache-Control': 'no-cache' },
      })
      try {
        const resp = yield instance.get(config.APP_SPECIAL_SERIES.seriesFileName)
        const response = resp.data
        self.tabsInfo = response.response.data
        self.setLoading(false)
      } catch (err) {
        self.setLoading(false)
        Sentry.log(`Fetch special series: ${JSON.stringify({ err })}`)
        console.log(err)
      }
    }),
  }))
