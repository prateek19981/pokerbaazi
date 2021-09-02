import { types, flow } from 'mobx-state-tree'
import FastImage from 'react-native-fast-image'

import { Api, Sentry } from '@services'
import { Device } from '@utils'

const defaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }
const defaultHomeLobbyBanners = Device.isFree ? [
  {
    name: "FREE_APP",
    buttonText: "",
    imageUri: "https://mobile.pokerbaazi.com/config/assets/game-listing-banners/free-app-banner-1.jpg",
    redirectionType: "WEBLINK",
    redirectionParams: {
      browserHeaderName: "",
      redirectionUrl: "https://pokerbaazi.app.link/e/4VhtkxAlcjb",
      browserRedirection: "external",
      extraParams: {}
    }
  }
] : []

export const AppConfigData = {
  tournamentList: [],
  sitAndGoList: [],
  freerRollList: [],
  privateTablesList: [],
  cashGamesList: [],
  leaderboardTournamentList: [],
  leaderboardCashList: [],
  tinyCarousel: defaultTinyCarouselData,
  tournamentTabs: {},
  referFriendBanner: {},
  referFriendBannerHowItWorks: {},
  homeLobbyBanners: defaultHomeLobbyBanners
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
    licBanners: types.maybe(types.frozen()),
    homeLobbyBanners: types.maybe(types.frozen()),
  })
  .actions((self) => ({
    fetchAppConfig: flow(function* () {
      try {
        const response = yield Api.getAppConfig()
        const data = response.msg

        if (data) {
          const imageUriData = []

          Object.keys(data).forEach(item => {
            if (item === 'tinyCarousel') {
              const tinyCarouselData = Object.keys(response.msg[item])
              tinyCarouselData.forEach(carousel => {
                imageUriData.push(...response.msg[item][carousel].map(i => ({ uri: i?.imageUri })))
              })
            } else if (item === 'tournamentTabs') {
              const tabsData = Object.keys(response.msg[item])
              tabsData.forEach(tab => {
                imageUriData.push({ uri: response.msg[item][tab]?.imageUri })
              })
            } else {
              imageUriData.push(...response.msg[item].map(i => ({ uri: i?.imageUri })))
            }
          })

          self.tournamentList = data.tournamentList
          self.sitAndGoList = data.sitAndGoList
          self.freerRollList = data.freerollList
          self.privateTablesList = data.privateTablesList
          self.cashGamesList = data.cashGamesList
          self.leaderboardTournamentList = data.leaderboardTournamentList
          self.leaderboardCashList = data.leaderboardCashList
          self.tinyCarousel = data.tinyCarousel
          self.tournamentTabs = data.tournamentTabs
          self.cashSmashBanners = data.cashSmash
          self.licBanners = data.lic
          self.homeLobbyBanners = data.homeLobbyBanners || defaultHomeLobbyBanners
          self.referFriendBanner = (data.referFriendBannermastHead && data.referFriendBannermastHead[0]) || {}
          self.referFriendBannerHowItWorks = (data.referFriendBannerhowItWorks && data.referFriendBannerhowItWorks[0]) || {}

          // Preloading all banner images
          FastImage.preload(imageUriData)
        }
      } catch (err) {
        Sentry.log(`Fetch app config: ${err}`)
      }
    })
  }))
