import { types, flow } from 'mobx-state-tree'
import axios from 'axios'
import { config } from '@config'
import { Sentry } from '@services'

const DefaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }
const DefaultBanners = {
  tournamentList: [],
  freerollList: [],
  privateTablesList: [],
  cashGamesList: []
}

export const AppConfigData = {
  banners: DefaultBanners,
  tinyCarousel: DefaultTinyCarouselData,
  tournamentTabs: {},
  referFriendBanner: {}
}

export const AppConfigModel = types
  .model('AppConfig', {
    banners: types.maybe(types.frozen()),
    tinyCarousel: types.maybe(types.frozen()),
    tournamentTabs: types.maybe(types.frozen()),
    referFriendBanner: types.maybe(types.frozen())
  })
  .actions((self) => ({
    fetchAppConfig: flow(function* () {
      const instance = axios.create({
        baseURL: config.APP_REMOTE_CONFIG.baseUrl,
        timeout: config.APP_REMOTE_CONFIG.timeout,
        headers: { 'Cache-Control': 'no-cache' },
      })
      try {
        const response = yield instance.get(config.APP_REMOTE_CONFIG.configFileName)
        self.banners = response?.data?.banners
        self.tinyCarousel = response?.data?.tinyCarousel
        self.tournamentTabs = response?.data?.tournamentTabs
        self.referFriendBanner = response?.data?.referFriendBanner
      } catch (err) {
        Sentry.log(`Fetch app config: ${JSON.stringify({ err })}`)
      }
    })
  }))
