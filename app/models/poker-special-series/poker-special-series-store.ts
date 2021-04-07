import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { DATE_FORMAT, Device, getFormattedDate, getMillis, Storage } from '@utils'
import * as mockData from './mock.json'
export const PokerSpecialSeriesModel = types
  .model('PokerSpecialSeries')
  .volatile(self => ({
    tabsInfo: null,
  }))
  .actions(self => ({
    fetchSpecialSeries: flow(function*() {
      // const instance = axios.create({
      //   baseURL: config.APP_REMOTE_BANNERS.baseUrl,
      //   timeout: config.APP_REMOTE_BANNERS.timeout,
      // })
      try {
        self.tabsInfo = mockData.response.data
      } catch (err) {
        console.log(err)
      }
    }),
  }))
