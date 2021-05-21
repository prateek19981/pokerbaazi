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
    tabBarHeight: 45,
    isPlaying: false,
    playerInfo: {
      currentTime: 0,
      playerDuration: 0
    }
  }))
  .actions(self => ({
    setLoading: loading => {
      self.isLoading = loading
    },
  }))
  .actions(self => ({
    setTabBarHeight: (npstabBarHeight) => {
      self.tabBarHeight = npstabBarHeight
    },
    setPlayAndPause: (playerState) => {
      self.isPlaying = playerState
    },
    setPlayerInfo: (playerInfo) => {
      self.playerInfo = playerInfo
    },
    fetchSpecialSeries: flow(function*(apiConfigKey) {
      const instance = axios.create({
        baseURL: config[apiConfigKey].baseUrl,
        timeout: config[apiConfigKey].timeout,
        headers: { 'Cache-Control': 'no-cache' },
      })
      try {
        const resp = yield instance.get(config[apiConfigKey].seriesFileName)
        const response = resp.data
        self.tabsInfo = response.response.data
        self.setLoading(false)
      } catch (err) {
        self.setLoading(false)
        Sentry.log(`Fetch special series: ${err}`)
        console.log(err)
      }
    }),
  }))
