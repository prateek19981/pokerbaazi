import { types, flow } from 'mobx-state-tree'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

const DefaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }

export const AppConfigData = {
  tournamentList: [],
  sitAndGoList: [],
  freerRollList: [],
  privateTablesList: [],
  cashGamesList: [],
  leaderboardTournamentList: [],
  leaderboardCashList: [],
  tinyCarousel: DefaultTinyCarouselData,
  tournamentTabs: {},
  referFriendBanner: {},
  referFriendBannerHowItWorks: {},
}

export const AppConfigModel = types
  .model('AppConfig', {
    tournamentList: types.maybe(types.frozen()),
    sitAndGoList: types.maybe(types.frozen()),
    freerRollList: types.maybe(types.frozen()),
    privateTablesList: types.maybe(types.frozen()),
    cashGamesList: types.maybe(types.frozen()),
    leaderboardTournamentList: types.maybe(types.frozen()),
    leaderboardCashList: types.maybe(types.frozen()),
    tinyCarousel: types.maybe(types.frozen()),
    tournamentTabs: types.maybe(types.frozen()),
    referFriendBanner: types.maybe(types.frozen()),
    referFriendBannerHowItWorks: types.maybe(types.frozen()),
    cashSmashBanners: types.maybe(types.frozen()),
    licBanners: types.maybe(types.frozen())
  })
  .actions((self) => ({
    fetchAppConfig: flow(function* () {
      try {
        const response = yield Api.getAppConfig()
        // console.log(response, 'resp')
        self.tournamentList = response?.msg?.tournamentList
        self.sitAndGoList = response?.msg?.sitAndGoList
        self.freerRollList = response?.msg?.freerollList
        self.privateTablesList = response?.msg?.privateTablesList
        self.cashGamesList = response?.msg?.cashGamesList
        self.leaderboardTournamentList = response?.msg?.leaderboardTournamentList
        self.leaderboardCashList = response?.msg?.leaderboardCashList
        self.tinyCarousel = response?.msg?.tinyCarousel
        self.tournamentTabs = response?.msg?.tournamentTabs
        self.cashSmashBanners = response?.msg?.cashSmash
        self.licBanners = response?.msg?.lic
        self.referFriendBanner = (response?.msg?.referFriendBannermastHead && response?.msg?.referFriendBannermastHead[0]) || {}
        self.referFriendBannerHowItWorks = (response?.msg?.referFriendBannerhowItWorks && response?.msg?.referFriendBannerhowItWorks[0]) || {}
      } catch (err) {
        Sentry.log(`Fetch app config: ${err}`)
      }
    })
  }))
