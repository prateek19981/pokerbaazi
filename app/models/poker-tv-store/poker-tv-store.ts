import { Api, ErrorHandler, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'
import { AVAILABLE_LANG, POKER_TV_SECTIONS, POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_TABS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { PACK_VERSION, TRACK_EVENTS, formatSecToHMS, trackEventCleverTap } from '@utils'

const pokerTvActions = (self) => ({
  getSelectedSectionData: (selectedTab: 'poker_tv' | 'learn', sectionId: number) => {
    const sectionData =
      selectedTab === POKER_TV_TABS.pokerTv.name ? self.sectionCategoriesPokerTv.get(sectionId) : self.sectionCategoriesLearn.get(sectionId)
    return sectionData
  },

  setSelectedTab: function (tab) {
    self.selectedTab = tab
  },

  clearVideoListingData: function () {
    self.videoListingData = []
  },

  updateSectionCategories: function () {
    const pokerTvMap = new Map()
    const learnMap = new Map()
    self.pokerTvSectionData.map((item) => {
      if (item.sectionType === 'series') {
        const itemId = item.id || 0
        const title = item.title || ''
        const subSeriesCategories = item.subSeries.map((item) => ({
          id: item.id || 0,
          title: item.title || '',
          description: item.description || '',
        }))
        pokerTvMap.set(itemId, { title, subSeriesCategories })
      }
      return null
    })

    self.learnSectionData.map((item) => {
      if (item.sectionType === 'series') {
        const itemId = item.id || 0
        const title = item.title || ''
        const subSeriesCategories = item.subSeries.map((item) => ({
          id: item.id || 0,
          title: item.title || '',
          description: item.description || '',
        }))
        learnMap.set(itemId, { title, subSeriesCategories })
      }
      return null
    })

    self.sectionCategoriesPokerTv = pokerTvMap
    self.sectionCategoriesLearn = learnMap
  },

  fetchPokerTvHomeData: flow(function* (section?: 'poker_tv' | 'learn' | '', lang?: AVAILABLE_LANG) {
    try {
      self.isLoading = true
      const params = {
        section,
        lang,
        app_version: PACK_VERSION,
      }
      const response = yield Api.getPokerTvHomeData(params)
      const data = response?.msg || {}
      if (data) {
        const { pokerTv, learn, sections } = data
        if (section) {
          if (section === POKER_TV_SECTIONS.pokerTv) self.pokerTvSectionData = sections
          else if (section === POKER_TV_SECTIONS.learn) self.learnSectionData = sections
        } else {
          self.pokerTvSectionData = pokerTv
          self.learnSectionData = learn
        }
        self.updateSectionCategories()
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvHomeData error, sectionId ${section}, sectionType ${lang}`, error)
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvHomeData' })
    }
  }),

  fetchSubSeriesData: flow(function* (
    sectionId: number,
    sectionType: 'series' | 'sub_series',
    lang: AVAILABLE_LANG,
    section: 'poker_tv' | 'learn',
    limit = 1000,
    offset = 0,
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
      }
      const response = yield Api.getPokerTvSeriesData(params)
      const data = response?.msg || {}
      if (data) {
        const { seriesData = {} } = data
        self.videoListingData = seriesData
        return seriesData
      }
    } catch (error) {
      Logger.log(
        `Poker Tv fetchSubSeriesData error, sectionId ${sectionId}, sectionType ${sectionType}, lang ${lang}, section ${section}`,
        error,
      )
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSeriesData' })
    }
  }),

  fetchPokerTvSeriesDetails: flow(function* (
    seriesId: number,
    section?: 'poker_tv' | 'learn' | '',
    lang?: AVAILABLE_LANG,
    type?: 'videos' | 'shorts',
  ) {
    try {
      self.isLoading = true
      const payload = {
        type: 'series',
        section,
        lang,
        id: seriesId,
        content_type: type,
        app_version: PACK_VERSION,
      }
      const response = yield Api.getPokerTvSeriesDetails(payload)
      const data = response?.msg || {}
      if (data) {
        if (type === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS) {
          self.pokerTvSeriesVideosList = data
          return self.pokerTvSeriesVideosList
        } else if (type === POKER_TV_SERIES_CONTENT_TYPE.SHORTS) {
          self.pokerTvSeriesShortsList = data
          return self.pokerTvSeriesShortsList
        }
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvSeriesDetails error, sectionId ${section}, sectionType ${lang}`, error)
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSeriesDetails' })
    }
  }),

  fetchShorts: flow(function* ({ id, subSeriesId, limit = 10 }: { id: number; subSeriesId: number; limit: number }) {
    try {
      const payload = {
        sub_series_id: subSeriesId,
        id,
        limit,
      }
      const response = yield Api.getPokerTvShortsData(payload)
      const data = response?.msg || {}
      return data
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvShortsData' })
    }
  }),

  postUserActivity: flow(function* (videoId: number) {
    try {
      const lastVideoPlayed = self.videosWatched[videoId]
      if (lastVideoPlayed) {
        if (lastVideoPlayed.seriesId === -99) {
          // last video id is -99. ideally should not happen.
        } else {
          const payload = {
            section: lastVideoPlayed.section,
            video_id: lastVideoPlayed.videoId,
            series_id: lastVideoPlayed.seriesId,
            sub_series_id: lastVideoPlayed.subSeriesId,
            video_duration_watched: lastVideoPlayed.videoDurationWatched,
            finished_video: lastVideoPlayed.finishedVideo,
          }
          trackEventCleverTap(TRACK_EVENTS.WATCH_TIME_ENDED, self.rootStore.AuthStore, {
            video_name: lastVideoPlayed.videoName,
            video_url: lastVideoPlayed.videoUrl,
            subseries_name: lastVideoPlayed.subseriesName,
            series_name: lastVideoPlayed.seriesName,
            end_time: formatSecToHMS(lastVideoPlayed.videoDurationWatched ?? 0),
          })

          const response = yield Api.postVideoWatchedActivityPokerTv(payload)
          const { kind } = response
          if (kind === 'ok') {
            // api success
          } else {
            // api failure
          }
        }

        self.videosWatched = {}
      }
    } catch (error) {
      Logger.log('Poker Tv post video watched error', error)
      ErrorHandler.log(JSON.stringify({ error, defaultError: 'somethingWentWrong', sentryLogText: 'postVideoWatchedActivityPokerTv' }))
    }
  }),

  updateWatchedVideos: flow(function* (videoData: {
    section: 'learn' | 'poker_tv'
    videoId: number
    seriesId: number
    subSeriesId: number
    videoDurationWatched: number
    finishedVideo: boolean
  }) {
    if (videoData?.videoId) {
      self.videosWatched[videoData.videoId] = videoData
    }
  }),
})

export const PokerTvModel = types
  .model('PokerTvStore')
  .extend(withRootStore)
  .volatile(() => ({
    pokerTvSectionData: [],
    learnSectionData: [],
    isPokerTvSectionLoading: false,
    isLearnSectionLoading: false,
    videoListingData: [],
    sectionCategoriesPokerTv: {},
    sectionCategoriesLearn: {},
    selectedTab: POKER_TV_TABS.pokerTv.name,
    videosWatched: {},
    pokerTvSeriesData: {},
    pokerTvSeriesVideosList: {},
    pokerTvSeriesShortsList: {},
  }))
  .actions(pokerTvActions)
  .props({
    // videosWatched: types.frozen
  })
