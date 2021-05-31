import { types, flow } from 'mobx-state-tree'
import { config } from '@config'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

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
      try {
        const response = yield Api.getAppConfig()
        self.banners = response?.msg?.banners
        self.tinyCarousel = response?.msg?.tinyCarousel
        self.tournamentTabs = response?.msg?.tournamentTabs
        self.referFriendBanner = response?.msg?.referFriendBanner
      } catch (err) {
        Sentry.log(`Fetch app config: ${err}`)
      }
    })
  }))
