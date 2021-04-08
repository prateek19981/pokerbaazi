import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getFormattedDate, getMillis, Storage } from '@utils'
export const PokerSpecialSeriesModel = types
  .model('PokerSpecialSeries')
  .volatile(self => ({
    tabsInfo: null,
    isLoading: false
  }))
  .actions(self => ({
    fetchSpecialSeries: flow(function*() {
      const instance = axios.create({
        baseURL: config.APP_SPECIAL_SERIES.baseUrl,
        timeout: config.APP_SPECIAL_SERIES.timeout,
      })
      try {
        self.isLoading = true
        const resp = yield instance.get(config.APP_SPECIAL_SERIES.seriesFileName)
        const response = resp.data
        self.tabsInfo = response.response.data
        self.isLoading = false
      } catch (err) {
        self.isLoading = false
        console.log(err)
      }
    }),
  }))
