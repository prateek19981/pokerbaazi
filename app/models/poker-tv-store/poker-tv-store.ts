import { Api, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'
import { AVAILABLE_LANG, POKER_TV_SECTIONS, POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_TABS, POKER_TV_TAB_NAME } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { PACK_VERSION, TRACK_EVENTS, formatSecToHMS, trackEventCleverTap } from '@utils'

const pokerTvActions = (self) => ({

  setSelectedTab: function (tab) {
    self.selectedTab = POKER_TV_TAB_NAME[tab]
  },

  clearVideoListingData: function () {
    self.videoListingData = []
  },

  setModalVisibility: function (flag){
    self.pokerTvModalVisibility = flag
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
          description: item.description || ''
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
          description: item.description || ''
        }))
        learnMap.set(itemId, { title, subSeriesCategories })
      }
      return null
    })

    self.sectionCategoriesPokerTv = pokerTvMap
    self.sectionCategoriesLearn = learnMap
  },

  fetchPokerTvSeriesGroupData: flow(function *(id: number, type: 'category'|'tag'|'player', section: 'poker-tv'|'learn', lang: 'en'|'hi' ) {
    try {
      const payload = { id, type, section, lang }
      const response = yield Api.getPokerTvSeriesGroupData(payload)
      if (response.kind === 'ok') {
        return response.msg
      } else {
        throw ( 'Error in success response.')
      }
    } catch (error){
      Logger.log(`[Poker Tv] [fetchPokerTvSeriesGroupData] error, sectionId ${section}, sectionType ${lang}`, error)
      // self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvHomeData' })
    }

  }),

  fetchPokerTvHomeData: flow(function *(section?: 'poker_tv' | 'learn' | '', lang?: AVAILABLE_LANG) {
    try {
      const params = {
        section,
        lang,
        app_version: PACK_VERSION
      }
      const response = yield Api.getPokerTvHomeDataV2(params)
      const data = response?.msg || {}
      // console.log(data)
      if (data) {
        const { pokerTv, learn, sections } = data
        if (section) {
          if (section === POKER_TV_SECTIONS.pokerTv) self.pokerTvSectionData = sections
          else if (section === POKER_TV_SECTIONS.learn) self.learnSectionData = sections
        } else {
          self.pokerTvSectionData = pokerTv
          self.learnSectionData = learn
        }

        // updating the featured categories
        self.pokerTvFeaturedCategories = (self.pokerTvSectionData.find(item => item.id === 'category') || {})?.data?.categoryData || []
        self.learnFeaturedCategories = (self.learnSectionData.find(item => item.id === 'category') || {})?.data?.categoryData || []

        self.updateSectionCategories()
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvHomeData error, sectionId ${section}, sectionType ${lang}`, error)
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvHomeData' })
    }
  }),

  fetchSubSeriesData: flow(function *(
    sectionId: number,
    sectionType: 'series' | 'sub_series',
    lang: AVAILABLE_LANG,
    section: 'poker_tv' | 'learn',
    limit = 1000,
    offset = 0,
    groupType = null,
    groupId = null,
    videoId = 0
  ) {
    try {
      const params: ObjectType = {
        id: sectionId,
        type: sectionType,
        lang,
        limit,
        offset,
        section,
        app_version: PACK_VERSION
      }
      if (groupType && (groupType === 'player' || groupType === 'tag') && videoId) {
        params.group_type = groupType
        params.group_id = groupId
        params.id = videoId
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
        error
      )
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSeriesData' })
    }
  }),

  fetchPokerTvSeriesDetails: flow(function *(
    seriesId: number,
    section?: 'poker_tv' | 'learn' | '',
    lang?: AVAILABLE_LANG,
    contentType?: 'videos' | 'shorts',
    groupType?: 'category'|'player'|'tag',
    subSeriesId?: number
  ) {
    try {
      const payloadType = (groupType === 'player' || groupType === 'tag') ? groupType : 'series'
      const payload = {
        type: payloadType,
        section,
        lang,
        id: seriesId,
        content_type: contentType,
        app_version: PACK_VERSION
      }
      if (groupType !== 'player' && groupType !== 'tag' && subSeriesId ) {payload.subSeriesId = subSeriesId}
      const response = yield Api.getPokerTvSeriesDetails(payload)

      const data = response?.msg || {}
      if (data) {
        if (contentType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS) {
          self.pokerTvSeriesVideosList = data
          return self.pokerTvSeriesVideosList
        } else if (contentType === POKER_TV_SERIES_CONTENT_TYPE.SHORTS) {
          self.pokerTvSeriesShortsList = data
          return self.pokerTvSeriesShortsList
        }
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvSeriesDetails error, sectionId ${section}, sectionType ${lang}`, error)
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSeriesDetails' })
    }
  }),

  fetchPokerTvSeriesDetailsV2: flow(function *(
    seriesId: number,
    section?: 'poker_tv' | 'learn' | '',
    lang?: AVAILABLE_LANG,
    contentType?: 'videos' | 'shorts',
    groupType?: 'category'|'player'|'tag',
    subSeriesId?: number
  ) {
    try {
      const payloadType = (groupType === 'player' || groupType === 'tag') ? groupType : 'series'
      const payload = {
        type: payloadType,
        section,
        lang,
        id: seriesId,
        content_type: contentType,
        app_version: PACK_VERSION
      }
      if (groupType !== 'player' && groupType !== 'tag' && subSeriesId ) {payload.subSeriesId = subSeriesId}
      const response = yield Api.getPokerTvSeriesDetails(payload)

      const data = response?.msg || {}
      if (data) {
        return data
      } else {
        return null
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvSeriesDetails error, sectionId ${section}, sectionType ${lang}`, error)
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSeriesDetails' })
    }
  }),

  clearPokerTvSeriesShortsList: () => {
    self.pokerTvSeriesShortsList = {}
  },

  clearPokerTvSeriesVideosList: () => {
    self.pokerTvSeriesVideosList = {}
  },

  fetchShorts: flow(function *({ id, subSeriesId, limit = 10, groupType = 'category', groupId = 0  }: {
    id: number
    subSeriesId: number
    limit: number
    groupType: 'category' | 'tag' | 'player'
    groupId: number
  }) {
    try {
      const payload: ObjectType = {
        sub_series_id: subSeriesId,
        id,
        limit
      }
      if (groupType !== 'category') {
        payload.group_type = groupType
        payload.group_id = groupId
      }
      const response = yield Api.getPokerTvShortsData(payload)
      const data = response?.msg || {}
      return data
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvShortsData' })
    }
  }),

  fetchFloaterButtonData: flow(function *(section?: 'poker_tv' | 'learn' | '', lang?: string){
    try {
      const params = {
        section,
        lang,
        app_version: PACK_VERSION
      }
      const response = yield Api.getPokerTvFloaterData(params)
      const data = response?.msg || {}
      if (data) {
        self.buttonData = data
        return self.buttonData
      }
    } catch (error) {
      Logger.log(
        `Poker Tv fetchFloaterButtonData error, lang ${lang}, section ${section}`,
        error
      )
    }
  }),

  postUserActivity: flow(function *(videoId: number) {
    try {
      const lastVideoPlayed = self.videosWatched[videoId]
      if (lastVideoPlayed) {
        if (lastVideoPlayed.seriesId === -99) {
          // last video id is -99. ideally should not happen.
        } else {
          const payload = {
            group_id: lastVideoPlayed.groupId,
            group_type: lastVideoPlayed.groupType,
            section: lastVideoPlayed.section,
            video_id: lastVideoPlayed.videoId,
            series_id: lastVideoPlayed.seriesId,
            sub_series_id: lastVideoPlayed.subSeriesId,
            video_duration_watched: lastVideoPlayed.videoDurationWatched,
            finished_video: lastVideoPlayed.finishedVideo
          }
          trackEventCleverTap(TRACK_EVENTS.WATCH_TIME_ENDED, self.rootStore.AuthStore, {
            video_name: lastVideoPlayed.videoName,
            video_url: lastVideoPlayed.videoUrl,
            subseries_name: lastVideoPlayed.subseriesName,
            series_name: lastVideoPlayed.seriesName,
            end_time: formatSecToHMS(lastVideoPlayed.videoDurationWatched ?? 0)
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
      Logger.error(JSON.stringify({ error, defaultError: 'somethingWentWrong', sentryLogText: 'postVideoWatchedActivityPokerTv' }), error)
    }
  }),

  updateWatchedVideos: function (videoData: {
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
  },

  setShowPokerTvTransition: (function (flag: boolean): void {
    self.showPokerTvTransition = flag
    self.showPokerTvTransitionFirstTime = false
  }),

  setShowFloaterButton: (function (flag: boolean): void {
    self.showFloaterButton = flag
  }),

  setSeriesSelectedFilterId: (function (id: null|number) {
    self.seriesSelectedFilterId = id
  })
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
    selectedTab: POKER_TV_TAB_NAME[POKER_TV_TABS.pokerTv.name],
    videosWatched: {},
    pokerTvSeriesData: {},
    pokerTvSeriesVideosList: {},
    pokerTvSeriesShortsList: {},
    pokerTvFeaturedCategories: [],
    learnFeaturedCategories: [],
    buttonData: {},
    // new flags
    seriesSelectedFilterId: null,
    showPokerTvTransition: false,
    showPokerTvTransitionFirstTime: true,
    pokerTvModalVisibility: false,
    showFloaterButton: false
  }))
  .actions(pokerTvActions)