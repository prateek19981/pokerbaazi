import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { CustomFastImage } from '@components'
import { LOBBY_ID } from '@constants'

const defaultTinyCarouselData = { tinyCarousel1: [{}, {}, {}] }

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
  homeLobbyBanners: [],
  tinyCarouselNew: [],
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
    homeLobbyBanners: types.maybe(types.frozen()),
    tinyCarouselNew: types.maybe(types.frozen()),
    homePopularFormats: types.maybe(types.frozen()),
    homeFreeGameFormats: types.maybe(types.frozen()),
    homeFunFormats: types.maybe(types.frozen()),
    homeSpecialHighlight: types.maybe(types.frozen()),
    homeFeatured: types.maybe(types.frozen()),
    homeOffers: types.maybe(types.frozen()),
    homeAllGames: types.maybe(types.frozen()),
    homeFooterImage: types.maybe(types.frozen()),
    homeSocialIcons: types.maybe(types.frozen()),
    homeBaaziStore: types.maybe(types.frozen()),
    homeTinyCarousel: types.maybe(types.frozen()),
    homeVideos: types.maybe(types.frozen()),
    homeLearnVideos: types.maybe(types.frozen()),
    homeHowToPlay: types.maybe(types.frozen()),
    homeSpecialHighlight2: types.maybe(types.frozen()),
    homeSpecialHighlight3: types.maybe(types.frozen()),
    rafTestimonial: types.maybe(types.frozen()),
    cashierBanners: types.maybe(types.frozen()),
    pokerSchoolIntroConfigData: types.maybe(types.frozen())
  })
  .actions((self) => ({
    fetchAppConfig: flow(function* () {
      try {
        const response = yield Api.getAppConfig()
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

          // TO BE REMOVED LATER
          const homeTinyCarousel = [
            {
              buttonText: 'Tutorial',
              imageUri:
                'https://pb-3-0-baazi-upload-qa.s3.ap-south-1.amazonaws.com/banner/images/01132022124909356u.png',
              name: 'Tutorial',
              redirectionParams: {
                extraParams: {
                  openTableIds: [
                    {
                      id: 'Tutorial',
                      roomId: 'Tutorial',
                      serverAddress: '',
                      lobbyId: LOBBY_ID.TUTORIAL,
                      gameId: 1,
                      uniquePlayerId: 100,
                      zoomConfigId: 1,
                      numberOfSeats: 4,
                      isSitOutDummyTable: false,
                      isDummy: true,
                      showTutorial: true,
                    },
                  ],
                  disableAnimation: true,
                },
                redirectionUrl: 'PokerTableMain',
              },
              redirectionType: 'SCREEN',
            },
            ...data.homeTinyCarousel,
          ]

          self.tournamentList = data.tournamentList
          self.sitAndGoList = data.sitAndGoList
          self.freeRollList = data.freerollList
          self.privateTablesList = data.privateTablesList
          self.cashGamesList = data.cashGamesList
          self.allinOrFoldList = data.allinOrFoldList
          self.leaderboardTournamentList = data.leaderboardTournamentList
          self.leaderboardCashList = data.leaderboardCashList
          self.tinyCarousel = data.tinyCarousel
          self.tournamentTabs = data.tournamentTabs
          self.cashSmashBanners = data.cashSmash
          self.licBanners = data.lic
          self.homeLobbyBanners = data.homeLobbyBanners
          self.tinyCarouselNew = formattedTinyCarousel
          self.homePopularFormats = data.homePopularFormats
          self.homeFreeGameFormats = data.homeFreeGameFormats
          self.homeFunFormats = data.homeFunFormats
          self.homeSpecialHighlight = data.homeSpecialHighlight
          self.homeFeatured = data.homeFeatured
          self.homeOffers = data.homeOffers
          self.homeAllGames = data.homeAllGames
          self.homeFooterImage = data.homeFooterImage
          self.homeSocialIcons = data.homeSocialIcons
          self.homeBaaziStore = data.homeBaaziStore
          self.homeTinyCarousel = homeTinyCarousel
          self.homeVideos = data.homeVideos
          self.homeLearnVideos = data.homeLearnVideos
          self.homeHowToPlay = data.homeHowToPlay
          self.homeSpecialHighlight2 = data.homeSpecialHighlight2
          self.homeSpecialHighlight3 = data.homeSpecialHighlight3
          self.referFriendBanner = (data.referFriendBannermastHead && data.referFriendBannermastHead[0]) || {}
          self.referFriendBannerHowItWorks =
            (data.referFriendBannerhowItWorks && data.referFriendBannerhowItWorks[0]) || {}
          self.rafTestimonial = data.rafTestimonial
          self.cashierBanners = data.cashierBanners
          // Preloading all banner images
          CustomFastImage.preload(imageUriData)
        }
      } catch (err) {
        Sentry.log(`Fetch app config: ${err}`)
      }
    }),

    fetAppRemotePokerSchoolConfig: flow(function *() {
      try {
        const response = yield Api.getAppRemotePokerSchoolConfig()
        const data = response.msg
        if (Object.keys(data).length && data.pokerSchoolAllApps) {
          self.pokerSchoolIntroConfigData = data.pokerSchoolAllApps[0]
        } else {
          self.pokerSchoolIntroConfigData = {}
        }

      }
      catch (error) {
        Sentry.log(`Fetch app remote poker school config: ${error}`)
      }
    })
  }))
