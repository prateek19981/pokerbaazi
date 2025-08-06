import { AVAILABLE_LANG, getActivePhase } from '@constants'
import { Api, Logger } from '@services'
import { Device, PACK_VERSION } from '@utils'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'

export enum NPSSectionType {
  Carousel = 'carousel',
  ImagePlaceholder = 'imagePlaceholder',
  ImageData = 'imageWithData',
  CarouselData = 'carouselWithData',
  CarouselPlaceholder = 'carouselPlaceholder',
  ShortVideo = 'shorts',
  GridVideo = 'grid',
  LinearVideo = 'linear',
  VideoBanner = 'videoCarousel',
  NpcRank = 'npcRankBanner',
  FeaturedTurnament= 'featuredTournamentV2',
  NpsForMoreUpdate= 'npsForMoreUpdate',
  ShortsLinearVideo = 'shortsLinear',
  NpsWinner = 'npsWinner',
  NewUpdates = 'newUpdates',
  NpsOfflineSchedule = 'npsOfflineSchedule',
  NpsStateHeroes = 'npsStateHeroes',
  NpsContenders = 'npsContenders',
  NpsPostChampionHeader = 'npsPostChampionHeader',
  NpsPostMostHypedPlayer = 'npsPostMostHypedPlayer',
  NpsPostMyPerformance = 'npsPostMyPerformance',
  NpsLeaderboardList = 'npsLeaderboardList',
  NpsStatsInTimer = 'npsStatsInTimer'
}

export enum EventStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETE = 'complete'
}

export enum EventRound {
  SECOND = 2,
  THIRD = 3,
  FOURTH = 4,
  FIFTH = 5
}

interface Section {
  sectionType: string
  data?: { leaderBoardId?: number } | null
  order: number
  sectionName: string
  sectionGridType: string
  sectionTitle: string
  sectionDesc: string
}

export const NPSModel = types
  .model('NPS')
  .extend(withRootStore)
  .volatile(() => ({
    npsPostStaticDetails: {},
    npsUserFireLikes: {},
    updatedNPSUserFireLikes: {
      likes: 0
    },
    npsHomeSectionsConfig: [],
    activeTabData: {},
    playAudio: true,
    currentStateHero: {},
    currentUserData: {},
    npsPhase: '',
    phaseWiseSectionsMapping: {},
    userList: [],
    isSelfUserFireLikesChanged: false
  }))
  .actions((self) => ({
    updatedNpsPhase: (value: string): void => {
      self.npsPhase = value
    },
    getNPSHomeSectionsConfig: flow(function* () {
      try {
        const staticConfigResponse = yield Api.getAppStaticConfig({ segmentKey: 'nps-users', isRelease: Device.isRelease })
        const data = JSON.parse(JSON.stringify(staticConfigResponse?.msg).replace(/\\\\n/g, '\\n'))
        self.npsHomeSectionsConfig = data?.tcoc_during || []
        self.phaseWiseSectionsMapping = data?.phaseWiseSectionsMapping || {}
        self.npsHomeSectionsConfig = [...self.npsHomeSectionsConfig].sort(
          (a: Record<string, never>, b: Record<string, never>) => a.order - b.order
        )
        return (self.npsHomeSectionsConfig as Section[]).find((section) => section.data?.leaderBoardId)?.data?.leaderBoardId || 0
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'getNPSHomeSectionsConfig' })
        // Return a default value to satisfy TypeScript
        return 0
      }
    }),

    getNPSHomeSectionsData: flow(function* () {
      try {
        const configResponse = yield Api.getAppConfig('base')
        return configResponse.msg
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'getNPSHomeSectionsData' })
      }
    }),

    setActiveTabData(data: object): void {
      self.activeTabData = data
    },

    setPlayAudio(data: boolean) {
      self.playAudio = data
    },

    fetchNpsNpcTournamentData: flow(function* (leaderBoardId = 0) {
      try {
        const params = {
          leaderboard_id: leaderBoardId,
          event_type: 'npc_post'
        }

        const response = yield Api.getPoyLeaderboardUsers(params)
        const data = response?.msg || {}
        self.currentStateHero = data?.currentStateHero
        self.currentUserData = data?.currentUserData
        self.userList = data?.userList
        return data
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'fetchNpsNpcTournamentData', sentryLogText: 'fetchNpsNpcTournamentData' })
      }
    }),

    fetchNpsSections: flow(function* (
      sectionId: number,
      sectionType: 'series' | 'sub_series',
      lang: AVAILABLE_LANG,
      section: 'poker_tv' | 'learn',
      types: NPSSectionType,
      limit: number = 1000,
      is_nps: boolean = false,
      offset = 0
    ) {
      try {
        const params = {
          id: sectionId,
          type: sectionType,
          lang,
          limit,
          offset,
          section,
          app_version: PACK_VERSION,
          is_nps
        }
        const response = yield Api.getPokerTvSeriesData(params)
        const data = response?.msg || {}
        return data?.seriesData
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getNpsStoriesListFailed', sentryLogText: 'getNpsStoriesList' })
      }
    }),

    fetchNPSTournamentsWinner: flow(function* (date: string, page_size: number, page_number: number) {
      try {
        const payload = { date, page_size, page_number }
        const apiResp = yield Api.getNPSTournamentsWinner(payload)
        if (apiResp.kind === 'ok' && !!apiResp.msg) {
          return apiResp.msg
        } else {
          return null
        }
      } catch (e) {
        Logger.log('[nps]: error in fetchNPSTournamentsWinner', JSON.stringify(e))
        return null
      }
    }),

    fetchNPSTournamentsWithName: flow(function* (query: string) {
      try {
        const encodedQuery = encodeURIComponent(query)
        const apiResp = yield Api.getNPSTournamentsWithName(encodedQuery)
        if (apiResp.kind === 'ok' && !!apiResp.msg?.touraments) {
          return apiResp.msg?.touraments
        } else {
          return []
        }
      } catch (e) {
        Logger.log('[nps]: error in fetchNPSTournamentsWithName', JSON.stringify(e))
        return []
      }
    }),

    fetchNpsBlogs: flow(function* (limit: number = 10, offset: number = 1) {
      try {
        const params = {
          limit,
          offset
        }
        const response = yield Api.getNpsArticles(params)
        const data = response?.msg?.blogs
        return data
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getNpsBlogsListFailed', sentryLogText: 'getNpsBlogsList' })
      }
    }),

    fetchNpsPostStaticDetails: flow(function* () {
      try {
        const response = yield Api.getNpsPostStaticDetails({ isRelease: Device.isRelease })
        self.npsPostStaticDetails = response?.msg
        const { duringNpcStartDate = '', duringNpcEndDate = '' } = response?.msg || {}
        self.npsPhase = getActivePhase({ duringNpcStartDate, duringNpcEndDate })
        return response?.msg
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getNpsPostStaticDetailsFailed', sentryLogText: 'getNpsPostStaticDetails' })
      }
    }),

    getNpsUserFireLikes: flow(function* () {
      try {
        const response = yield Api.getNpsUserFireLikes()
        self.npsUserFireLikes = response?.msg
        const userId = self.rootStore.AuthStore.userId
        if (self.npsUserFireLikes?.[userId] > (self.rootStore.AppStateStore.selfLastFireLikes.get(userId) ?? 0)) {
          self.isSelfUserFireLikesChanged = true
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getNpsUserFireLikesFailed', sentryLogText: 'getNpsUserFireLikesFailed' })
      }
    }),

    updateSelfUserFireLikes: (): void => {
      const userId = self.rootStore.AuthStore.userId
      self.rootStore.AppStateStore.setUserLikes(userId, Number(self.npsUserFireLikes?.[userId]))
      self.isSelfUserFireLikesChanged = false
    },

    updatedNpsUserFireLikes: flow(function *(userId: string) {
      try {
        const params = {
          user_id: userId
        }
        const response = yield Api.updatedNpsUserFireLikes(params)
        self.updatedNPSUserFireLikes = response?.msg
        self.npsUserFireLikes[userId] = self.updatedNPSUserFireLikes.likes
        self.npsUserFireLikes = { ...self.npsUserFireLikes }
        const selfUserId = self.rootStore.AuthStore.userId
        self.rootStore.AppStateStore.setUserLikes(selfUserId, Number(self.npsUserFireLikes?.[selfUserId]))
        return response?.msg
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'updatedNpsUserFireLikesFailed', sentryLogText: 'updatedNpsUserFireLikesFailed' })
      }
    }),

    resetNPSData: (): void => {
      self.npsUserFireLikes = {}
      self.updatedNPSUserFireLikes = {
        likes: 0
      }
      self.npsPostStaticDetails = {}
      self.currentStateHero = {}
      self.userList = []
    }
  }))
