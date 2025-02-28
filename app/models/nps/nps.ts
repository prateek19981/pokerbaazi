import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../extensions'
import { AVAILABLE_LANG } from '@constants'
import { Device, PACK_VERSION } from '@utils'
import { Api, Logger } from '@services'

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
  NewUpdates = 'newUpdates'
}

export const NPSModel = types
  .model('NPS')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    npsHomeSectionsConfig: [],
    activeTabData: {},
    playAudio: true
  }))
  .actions((self) => ({
    getNPSHomeSectionsConfig: flow(function *() {
      try {
        const staticConfigResponse = yield Api.getAppStaticConfig({ segmentKey: 'nps-users', isRelease: Device.isRelease })
        const data = JSON.parse(JSON.stringify(staticConfigResponse?.msg).replace(/\\\\n/g, '\\n'))
        self.npsHomeSectionsConfig = data?.newSections || []
        self.npsHomeSectionsConfig = [...self.npsHomeSectionsConfig].sort(
          (a: Record<string, never>, b: Record<string, never>) => a.order - b.order
        )
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'getNPSHomeSectionsConfig' })
      }
    }),

    getNPSHomeSectionsData: flow(function *() {
      try {
        const configResponse = yield Api.getAppConfig('base')
        return configResponse.msg
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'getNPSHomeSectionsData' })
      }
    }),
    setActiveTabData(data: object) {
      self.activeTabData = data
    },
    setPlayAudio(data: boolean) {
      self.playAudio = data
    },
    fetchNpsNpcTournamentData: flow(function *(
      leaderBoardId = 0
    ) {
      try {
        const params = {
          leaderboard_id: leaderBoardId
        }
        const response =  yield Api.getPoyLeaderboardUsers(params)
        const data = response?.msg || {}
        return data
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'fetchNpsNpcTournamentData', sentryLogText: 'fetchNpsNpcTournamentData' })
      }
    }),
    fetchNpsSections: flow(function *(
      sectionId: number,
      sectionType: 'series' | 'sub_series',
      lang: AVAILABLE_LANG,
      section: 'poker_tv' | 'learn',
      types: NPSSectionType,
      limit: number = 1000,
      is_nps: boolean = true,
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

    fetchNPSTournamentsWinner: flow(function *(date: string, page_size: number, page_number: number) {
      try {
        const payload = { date, page_size, page_number }
        const apiResp = yield Api.getNPSTournamentsWinner(payload)
        if (apiResp.kind === 'ok' && !!apiResp.msg ) {
          return apiResp.msg
        } else {
          return null
        }
      } catch (e) {
        Logger.log('[nps]: error in fetchNPSTournamentsWinner', JSON.stringify(e))
        return null
      }
    }),

    fetchNPSTournamentsWithName: flow(function *(query: string) {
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
    fetchNpsBlogs: flow(function *(limit: number = 10, offset: number = 1){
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
    })
  }))
