import { flow, types } from 'mobx-state-tree'

import { Api, CleverTap, ErrorHandler } from '@services'
import { Device, isVersionGreaterThanCurrent, isVersionLessThanCurrent } from '@utils'
import { CustomImagePreload, CustomImageSource } from '@components'
import { withRootStore } from '../extensions'

const defaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }
export const DEFAULT_SEGMENT_KEY = Device.isFull ? 'base' : 'free'

const getActiveBanners = (banners: DeeplinkNavigationDataType[]) => {
  return banners.filter((banner) => {

    try {
      const bannerStartTime = banner.startTime
      const bannerEndTime = banner.endTime
      const bannerUsers = (banner.userIdList || banner.redirectionParams?.extraParams?.userIdList)?.split(',') || []

      const bannerMinVersion = banner.minVersion || banner.redirectionParams?.extraParams?.minVersion
      const bannerMaxVersion = banner.maxVersion || banner.redirectionParams?.extraParams?.maxVersion

      if (!bannerStartTime && !bannerEndTime && !bannerMinVersion && !bannerMaxVersion && !bannerUsers.length) return true

      // Checking is banner active using start and end time
      const startTime = new Date(banner.startTime + " UTC+05:30").getTime()
      const endTime = new Date(banner.endTime + " UTC+05:30").getTime()
      const currentTime = Date.now()

      const isBannerActive = (!startTime || currentTime >= startTime) && (!endTime || currentTime <= endTime)

      // Checking is banner active using app min and max versions
      const isBannerActiveForCurrentVersion = (
        (!bannerMinVersion || isVersionGreaterThanCurrent(bannerMinVersion)) &&
        (!bannerMaxVersion || isVersionLessThanCurrent(bannerMaxVersion))
      )

      const isBannerActiveForUser = !bannerUsers.length || bannerUsers.includes(String(self.rootStore.AuthStore.userId))

      return isBannerActive && isBannerActiveForCurrentVersion && isBannerActiveForUser
    } catch (error) {
      ErrorHandler.log(`AppConfigStore::getActiveBanners - error: ${error}, banner: ${JSON.stringify(banner)}`)
    }
    return false
  })
}
const appStaticActions = (self: any) => ({
  fetchConfig: flow(function* (segmentKey = DEFAULT_SEGMENT_KEY) {
    try {
      const response = yield Api.getAppConfig(segmentKey)
      const data: any = response.msg

      if (data) {

        const validBanners = Object.values(data).find((item: any) => item.length)
        if (!validBanners) {
          return
        }

        const bannersToPreload: CustomImageSource[] = []

        if (data.tournamentList) self.tournamentList = getActiveBanners(data.tournamentList)
        if (data.sitAndGoList) self.sitAndGoList = getActiveBanners(data.sitAndGoList)
        if (data.freerollList) self.freeRollList = getActiveBanners(data.freerollList)
        if (data.privateTablesList) self.privateTablesList = getActiveBanners(data.privateTablesList)
        if (data.cashGamesList) self.cashGamesList = getActiveBanners(data.cashGamesList)
        if (data.ofcGamesList) self.ofcGamesList = getActiveBanners(data.ofcGamesList)
        if (data.allinOrFoldList) self.allinOrFoldList = getActiveBanners(data.allinOrFoldList)
        if (data.leaderboardTournamentList) self.leaderboardTournamentList = getActiveBanners(data.leaderboardTournamentList)
        if (data.leaderboardCashList) self.leaderboardCashList = getActiveBanners(data.leaderboardCashList)
        if (data.tinyCarousel) self.tinyCarousel = getActiveBanners(data.tinyCarousel)
        if (data.tournamentTabs) self.tournamentTabs = data.tournamentTabs
        if (data.cashSmash) self.cashSmashBanners = getActiveBanners(data.cashSmash)
        if (data.lic) self.licBanners = getActiveBanners(data.lic)
        if (data.referFriendBanner && data.referFriendBannermastHead && data.referFriendBannermastHead[0]) {
          self.referFriendBanner = data.referFriendBannermastHead[0]
        }
        if (data.referFriendBannerhowItWorks && data.referFriendBannerhowItWorks[0]) {
          self.referFriendBannerHowItWorks = data.referFriendBannerhowItWorks[0]
        }
        if (data.rafTestimonial) self.rafTestimonial = getActiveBanners(data.rafTestimonial)
        if (data.cashierBanners) self.cashierBanners = getActiveBanners(data.cashierBanners)
        if (data.cashierAddCashBanners) self.cashierAddCashBanners = getActiveBanners(data.cashierAddCashBanners)
        if (data.appAllGames) self.appAllGames = getActiveBanners(data.appAllGames)
        if (data.appAllGamesPopular) self.appAllGamesPopular = getActiveBanners(data.appAllGamesPopular)
        if (data.appAllGamesQuickFun) self.appAllGamesQuickFun = getActiveBanners(data.appAllGamesQuickFun)
        if (data.appAllGamesFree) self.appAllGamesFree = getActiveBanners(data.appAllGamesFree)
        if (data.npsNativeScreen) self.npsNativeScreen = getActiveBanners(data.npsNativeScreen)

        const homeBanners: any = {}

        homeBanners.homeLobbyBanners = getActiveBanners(data.homeLobbyBanners || self.homeBanners.homeLobbyBanners || [])
        homeBanners.homePopularFormats = getActiveBanners(data.homePopularFormats || self.homeBanners.homePopularFormats || [])
        homeBanners.homePopularExtraFormats = getActiveBanners(data.homePopularExtraFormats || self.homeBanners.homePopularExtraFormats || [])
        homeBanners.homeFreeGameFormats = getActiveBanners(data.homeFreeGameFormats || self.homeBanners.homeFreeGameFormats || [])
        homeBanners.homeFunFormats = getActiveBanners(data.homeFunFormatsV2 || self.homeBanners.homeFunFormats || [])
        homeBanners.homeSpecialHighlight = getActiveBanners(data.homeSpecialHighlight || self.homeBanners.homeSpecialHighlight || [])
        homeBanners.homeFeatured = getActiveBanners(data.homeFeatured || self.homeBanners.homeFeatured || [])
        homeBanners.homeOffers = getActiveBanners(data.homeOffers || self.homeBanners.homeOffers || [])
        homeBanners.homeAllGames = getActiveBanners(data.homeAllGames || self.homeBanners.homeAllGames || [])
        homeBanners.homeFooterImage = getActiveBanners(data.homeFooterImage || self.homeBanners.homeFooterImage || [])
        homeBanners.homeSocialIcons = getActiveBanners(data.homeSocialIcons || self.homeBanners.homeSocialIcons || [])
        homeBanners.homeBaaziStore = getActiveBanners(data.homeBaaziStore || self.homeBanners.homeBaaziStore || [])
        homeBanners.homeTinyCarousel = getActiveBanners(data.homeTinyCarousel || self.homeBanners.homeTinyCarousel || [])
        homeBanners.homeVideos = getActiveBanners(data.homeVideos || self.homeBanners.homeVideos || [])
        homeBanners.homePokerGo = getActiveBanners(data.homePokerGo || self.homeBanners.homePokerGo || [])
        homeBanners.homeLearnVideos = getActiveBanners(data.homeLearnVideos || self.homeBanners.homeLearnVideos || [])
        homeBanners.homeHowToPlay = getActiveBanners(data.homeHowToPlay || self.homeBanners.homeHowToPlay || [])
        homeBanners.homeSpecialHighlight2 = getActiveBanners(data.homeSpecialHighlight2 || self.homeBanners.homeSpecialHighlight2 || [])
        homeBanners.homeSpecialHighlight3 = getActiveBanners(data.homeSpecialHighlight3 || self.homeBanners.homeSpecialHighlight3 || [])
        homeBanners.homeFtd = getActiveBanners(data.homeFtd || self.homeBanners.homeFtd || [])
        homeBanners.homeKyc = getActiveBanners(data.homeKyc || self.homeBanners.homeKyc || [])
        homeBanners.homePrivateTable = getActiveBanners(data.homePrivateTable || self.homeBanners.homePrivateTable || [])
        homeBanners.homeUpcomingTournaments = getActiveBanners(data.homeUpcomingTournaments || self.homeBanners.homeUpcomingTournaments || [])
        homeBanners.homePokerShots = getActiveBanners(data.homePokerShots || self.homeBanners.homePokerShots || [])
        homeBanners.homeHighlightFeature1 = getActiveBanners(data.homeHighlightFeature1 || self.homeBanners.homeHighlightFeature1 || [])

        Object.keys(homeBanners).forEach(bannerCategory => {
          homeBanners[bannerCategory] = getActiveBanners(homeBanners[bannerCategory])
          homeBanners[bannerCategory]?.forEach((banner: { imageUri: string }) => {
            if (banner.imageUri) {
              const uri = banner.imageUri
              bannersToPreload.push({ uri, priority: 'high', cache: 'immutable' })
            }
          })
        })

        self.appAllGames?.forEach((banner: { imageUri: string }) => {
          if (banner.imageUri) bannersToPreload.push({ uri: banner.imageUri, priority: 'high', cache: 'immutable' })
        })

        self.appAllGamesPopular?.forEach((banner: { imageUri: string }) => {
          if (banner.imageUri) bannersToPreload.push({ uri: banner.imageUri, priority: 'high', cache: 'immutable' })
        })

        self.appAllGamesQuickFun?.forEach((banner: { imageUri: string }) => {
          if (banner.imageUri) bannersToPreload.push({ uri: banner.imageUri, priority: 'high', cache: 'immutable' })
        })

        self.appAllGamesFree?.forEach((banner: { imageUri: string }) => {
          if (banner.imageUri) bannersToPreload.push({ uri: banner.imageUri, priority: 'high', cache: 'immutable' })
        })

        if (bannersToPreload?.length) {
          CustomImagePreload(bannersToPreload)
        }

        self.homeBanners = homeBanners

      }
    } catch (err) {
      ErrorHandler.log(`Fetch app config: ${err}`)
    }
  }),

  fetAppRemotePokerSchoolConfig: flow(function *() {
    try {
      const response = yield Api.getAppRemotePokerSchoolConfig()
      self.pokerSchoolIntroConfigData = response.msg
    }
    catch (error) {
      ErrorHandler.log(`Fetch app remote poker school config: ${error}`)
    }
  }),

  fetchAllSegments: flow(function*() {
    try {
      const response = yield Api.getUserDisplaySegments()
      self.displaySegments = response?.msg?.displaySegments || []
      self.displaySegments = self.displaySegments || self.displaySegments[0]
    }
    catch (error) {
      ErrorHandler.log(`getUserDisplaySegments: ${error}`)
    }
  }),

  updateUserSegment: (userSegment:any) => {
    const configName = userSegment || DEFAULT_SEGMENT_KEY
    self.userCurrentSegment = { segmentKey: configName }
    CleverTap.profileSet({ configName })
  },

})

const appStaticViews = (self: any) => ({
  get userSegmentKey() {
    if (typeof self.userCurrentSegment?.segmentKey === 'string') {
      return self.userCurrentSegment.segmentKey
    } else {
      return ''
    }
  },
})

export const AppConfigData = {
  tournamentList: [],
  sitAndGoList: [],
  freeRollList: [],
  privateTablesList: [],
  cashGamesList: [],
  ofcGamesList: [],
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
    homePopularExtraFormats: [],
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
    homePokerGo: [],
    homeLearnVideos: [],
    homeHowToPlay: [],
    homeSpecialHighlight2: [],
    homeSpecialHighlight3: [],
    homeFtd: [],
    homeKyc: [],
    homeUpcomingTournaments: [],
    homePrivateTable: [],
    homePokerShots: [],
    homeHighlightFeature1: [],
  },
  rafTestimonial: [],
  cashierBanners: [],
  cashierAddCashBanners: [],
  appAllGames: [],
  appAllGamesPopular: [],
  appAllGamesQuickFun: [],
  appAllGamesFree: [],
  pokerSchoolIntroConfigData: {}
}

export const AppConfigModel = types
  .model('AppConfig', {
    tournamentList: types.maybe(types.frozen()),
    sitAndGoList: types.maybe(types.frozen()),
    freeRollList: types.maybe(types.frozen()),
    privateTablesList: types.maybe(types.frozen()),
    cashGamesList: types.maybe(types.frozen()),
    ofcGamesList: types.maybe(types.frozen()),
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
    homeBanners: types.optional(types.frozen(), {}),
    rafTestimonial: types.maybe(types.frozen()),
    cashierBanners: types.maybe(types.frozen()),
    cashierAddCashBanners: types.maybe(types.frozen()),
    appAllGames: types.maybe(types.frozen()),
    appAllGamesPopular: types.maybe(types.frozen()),
    appAllGamesQuickFun: types.maybe(types.frozen()),
    appAllGamesFree: types.maybe(types.frozen()),
    npsNativeScreen: types.maybe(types.frozen()),
    pokerSchoolIntroConfigData: types.maybe(types.frozen()),
    userCurrentSegment: types.maybe(types.frozen({ segmentKey: DEFAULT_SEGMENT_KEY }))
  })
  .actions(appStaticActions)
  .views(appStaticViews)
  .extend(withRootStore)
  .volatile(() => ({
    displaySegments: [],
  }))
