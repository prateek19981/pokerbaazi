import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { CustomFastImage } from '@components'
import { Device } from '@baazi-games/rn-utils-device'

const defaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }
// TODO: remove Device.isProd check when BO code moves to prod
export const DEFAULT_SEGMENT_KEY = Device.isFull ? (Device.isProd ? '' : 'default') : ''

const appStaticActions = self => ({
  fetchConfig: flow(function* (segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      const response = yield Api.getAppConfig(segmentKey)
      const data = response.msg

      if (data) {
        const imageUriData = []
        const formattedTinyCarousel = []

        Object.keys(data).forEach((item) => {
          if (item === 'tinyCarousel') {
            const tinyCarouselData = Object.keys(response.msg[item])
            tinyCarouselData.forEach((carousel) => {
              formattedTinyCarousel.push(...response.msg[item][carousel])
              imageUriData.push(...response.msg[item][carousel].map((i) => ({ uri: i?.imageUri })))
            })
          } else if (item === 'tournamentTabs') {
            const tabsData = Object.keys(response.msg[item])
            tabsData.forEach((tab) => {
              imageUriData.push({ uri: response.msg[item][tab]?.imageUri })
            })
          } else {
            imageUriData.push(...response.msg[item].map((i) => ({ uri: i?.imageUri })))
          }
        })

        self.tournamentList = data.tournamentList || []
        self.sitAndGoList = data.sitAndGoList || []
        self.freeRollList = data.freerollList || []
        self.privateTablesList = data.privateTablesList || []
        self.cashGamesList = data.cashGamesList || []
        self.allinOrFoldList = data.allinOrFoldList || []
        self.leaderboardTournamentList = data.leaderboardTournamentList || []
        self.leaderboardCashList = data.leaderboardCashList || []
        self.tinyCarousel = data.tinyCarousel || []
        self.tournamentTabs = data.tournamentTabs || {}
        self.cashSmashBanners = data.cashSmash || []
        self.licBanners = data.lic || []
        self.tinyCarouselNew = formattedTinyCarousel
        self.referFriendBanner = (data.referFriendBannermastHead && data.referFriendBannermastHead[0]) || {}
        self.referFriendBannerHowItWorks =
          (data.referFriendBannerhowItWorks && data.referFriendBannerhowItWorks[0]) || {}
        self.rafTestimonial = data.rafTestimonial || []
        self.cashierBanners = data.cashierBanners || []

        self.homeBanners.homeLobbyBanners = data.homeLobbyBanners || []
        self.homeBanners.homePopularFormats = data.homePopularFormats || []
        self.homeBanners.homeFreeGameFormats = data.homeFreeGameFormats || []
        self.homeBanners.homeFunFormats = data.homeFunFormats || []
        self.homeBanners.homeSpecialHighlight = data.homeSpecialHighlight || []
        self.homeBanners.homeFeatured = data.homeFeatured || []
        self.homeBanners.homeOffers = data.homeOffers || []
        self.homeBanners.homeAllGames = data.homeAllGames || []
        self.homeBanners.homeFooterImage = data.homeFooterImage || []
        self.homeBanners.homeSocialIcons = data.homeSocialIcons || []
        self.homeBanners.homeBaaziStore = data.homeBaaziStore || []
        self.homeBanners.homeTinyCarousel = data.homeTinyCarousel || []
        self.homeBanners.homeVideos = data.homeVideos || []
        self.homeBanners.homeLearnVideos = data.homeLearnVideos || []
        self.homeBanners.homeHowToPlay = data.homeHowToPlay || []
        self.homeBanners.homeSpecialHighlight2 = data.homeSpecialHighlight2 || []
        self.homeBanners.homeSpecialHighlight3 = data.homeSpecialHighlight3 || []

        // Preloading all banner images
        // CustomFastImage.preload(imageUriData)
      }
    } catch (err) {
      Sentry.log(`Fetch app config: ${err}`)
    }
  }),

  fetAppRemotePokerSchoolConfig: flow(function *() {
    try {
      const response = yield Api.getAppRemotePokerSchoolConfig()
      self.pokerSchoolIntroConfigData = response.msg
    }
    catch (error) {
      Sentry.log(`Fetch app remote poker school config: ${error}`)
    }
  }),

  fetchAllSegments: flow(function*() {
    try {
      const response = yield Api.getUserDisplaySegments()
      self.displaySegments = response?.msg?.displaySegments || []
      self.displaySegments = self.displaySegments || self.displaySegments[0]
    }
    catch (error) {
      Sentry.log(`getUserDisplaySegments: ${error}`)
    }
  }),

  updateUserSegment: (userSegment:any) => {
    self.userCurrentSegment = { segmentKey: userSegment || DEFAULT_SEGMENT_KEY }
  }
})

const appStaticViews = (self) => ({
  get userSegmentKey() {
    if (typeof self.userCurrentSegment?.segmentKey === 'string') {
      return self.userCurrentSegment.segmentKey
    } else {
      return ""
    }
  }
})

export const AppConfigData = {
  tournamentList: [],
  sitAndGoList: [],
  freeRollList: [],
  privateTablesList: [],
  cashGamesList: [],
  allinOrFoldList: [],
  leaderboardTournamentList: [],
  leaderboardCashList: [],
  tinyCarousel: defaultTinyCarouselData,
  tournamentTabs: {},
  referFriendBanner: {},
  referFriendBannerHowItWorks: {},
  tinyCarouselNew: [],
  homeBanners: {
    homeLobbyBanners: [],
    homePopularFormats: [],
    homeFreeGameFormats: [],
    homeFunFormats: [],
    homeSpecialHighlight: [],
    homeFeatured: [],
    homeOffers: [],
    homeAllGames: [],
    homeFooterImage: [],
    homeSocialIcons: [],
    homeBaaziStore: [],
    homeTinyCarousel: [],
    homeVideos: [],
    homeLearnVideos: [],
    homeHowToPlay: [],
    homeSpecialHighlight2: [],
    homeSpecialHighlight3: [],
    homePokerShuffled: []
  },
  rafTestimonial: [],
  cashierBanners: [],
  pokerSchoolIntroConfigData: {}
}

export const AppConfigModel = types
  .model('AppConfig', {
    tournamentList: types.maybe(types.frozen()),
    sitAndGoList: types.maybe(types.frozen()),
    freeRollList: types.maybe(types.frozen()),
    privateTablesList: types.maybe(types.frozen()),
    cashGamesList: types.maybe(types.frozen()),
    allinOrFoldList: types.maybe(types.frozen()),
    leaderboardTournamentList: types.maybe(types.frozen()),
    leaderboardCashList: types.maybe(types.frozen()),
    tinyCarousel: types.maybe(types.frozen()),
    tournamentTabs: types.maybe(types.frozen()),
    referFriendBanner: types.maybe(types.frozen()),
    referFriendBannerHowItWorks: types.maybe(types.frozen()),
    cashSmashBanners: types.maybe(types.frozen()),
    licBanners: types.maybe(types.frozen()),
    tinyCarouselNew: types.maybe(types.frozen()),
    homeBanners: types.maybe(types.frozen()),
    rafTestimonial: types.maybe(types.frozen()),
    cashierBanners: types.maybe(types.frozen()),
    pokerSchoolIntroConfigData: types.maybe(types.frozen()),
    userCurrentSegment: types.maybe(types.frozen({ segmentKey: DEFAULT_SEGMENT_KEY }))
  })
  .actions(appStaticActions)
  .views(appStaticViews)
  .volatile(() => ({
    displaySegments: [],
  }))
