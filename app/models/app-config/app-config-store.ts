import { types, flow } from 'mobx-state-tree'
import { Sentry } from '@services'
import { Api } from '../../services/account-api/network/api'

const DefaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }

export const AppConfigData = {
  tournamentList: [],
  sitAndGoList: [],
  freerollList: [],
  privateTablesList: [],
  cashGamesList: [],
  leaderboardTournamentList: [],
  leaderboardCashList: [],
  tinyCarousel: DefaultTinyCarouselData,
  tournamentTabs: {},
  referFriendBannermastHead: {},
  referFriendBannerhowItWorks: {}
}

export const AppConfigModel = types
  .model('AppConfig', {
    tournamentList: types.maybe(types.frozen()),
    sitAndGoList: types.maybe(types.frozen()),
    freerollList: types.maybe(types.frozen()),
    privateTablesList: types.maybe(types.frozen()),
    cashGamesList: types.maybe(types.frozen()),
    leaderboardTournamentList: types.maybe(types.frozen()),
    leaderboardCashList: types.maybe(types.frozen()),
    tinyCarousel: types.maybe(types.frozen()),
    tournamentTabs: types.maybe(types.frozen()),
    referFriendBannermastHead: types.maybe(types.frozen()),
    referFriendBannerhowItWorks: types.maybe(types.frozen())
  })
  .actions((self) => ({
    fetchAppConfig: flow(function* () {
      try {
        const response = yield Api.getAppConfig()
        self.tournamentList = response?.msg?.tournamentList
        self.sitAndGoList = response?.msg?.cashGamesList
        self.freerollList = response?.msg?.freerollList
        self.privateTablesList = response?.msg?.privateTablesList
        self.cashGamesList = response?.msg?.cashGamesList
        self.leaderboardTournamentList = response?.msg?.leaderboardTournamentList
        self.leaderboardCashList = response?.msg?.leaderboardCashList
        self.tinyCarousel = response?.msg?.tinyCarousel
        self.tournamentTabs = response?.msg?.tournamentTabs
        self.referFriendBannermastHead = (response?.msg?.referFriendBannermastHead && response?.msg?.referFriendBannermastHead[0]) || {}
        self.referFriendBannerhowItWorks = (response?.msg?.referFriendBannerhowItWorks && response?.msg?.referFriendBannerhowItWorks[0]) || {}
      } catch (err) {
        Sentry.log(`Fetch app config: ${err}`)
      }
    })
  }))
