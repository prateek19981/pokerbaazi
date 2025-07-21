import { Api, API_OK, Logger, SNACKBAR_STATUS } from '@services'
import { flow, types } from 'mobx-state-tree'
import { AVAILABLE_LANG, POKER_TV_SECTIONS, POKER_TV_TABS, POKER_TV_TAB_NAME } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Device, PACK_VERSION, TRACK_EVENTS, formatSecToHMS, trackEventCleverTap } from '@utils'
import { AppLanguage } from '../app-state'

const pokerTvActions = (self) => ({

  setSelectedTab: (tab): void => {
    self.selectedTab = POKER_TV_TAB_NAME[tab]
  },

  setModalVisibility: (flag): void => {
    self.pokerTvModalVisibility = flag
  },

  fetchPokerTvSeriesGroupData: flow(function *(
    id: number,
    type: 'category' | 'tag' | 'player',
    section: 'poker-tv' | 'learn',
    lang: 'en' | 'hi'
  ) {
    try {
      const payload = { id, type, section, lang }
      const response = yield Api.getPokerTvSeriesGroupData(payload)
      if (response.kind === 'ok') {
        return response.msg
      } else {
        throw 'Error in success response.'
      }
    } catch (error) {
      Logger.log(`[Poker Tv] [fetchPokerTvSeriesGroupData] error, sectionId ${section}, sectionType ${lang}`, error)
    }
  }),

  fetchPokerTvHomeConfig: flow(function *() {
    try {
      const env = Device.isRelease ? 'prod' :  Device?.isProd ? 'staging' : 'qa'
      const payload = {
        app_version: PACK_VERSION,
        app_env: env,
        segment_key: ''
      }
      const response = yield Api.getPokerTvHomeConfig(payload)
      const data = response?.msg || {}
      if (response.kind === 'ok') {
        self.pokerTvHomeConfig = data?.pokerTvHomeConfig || []
        self.learnHomeConfig =  data?.learnHomeConfig || []
        self.buttonList =  data?.buttonList || []
      }
    } catch (error) {
      Logger.log(`[Poker Tv]:  fetchPokerTvHomeConfig env ${Device.isRelease ? 'prod' :  Device?.isStaging ? 'staging' : 'debug'} `)
      self.hasInternet &&  self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'fetchPokerTvHomeConfig' })
    }
  }),

  fetchPokerTvHomeData: flow(function *(section?: 'poker_tv' | 'learn' | '', lang?: AppLanguage) {
    try {
      const params = {
        section,
        lang,
        app_version: PACK_VERSION
      }
      const response = yield Api.getPokerTvHomeDataV2(params)
      const data = response?.msg || {}
      if (data) {
        const { pokerTv, learn, sections } = data
        if (section) {
          if (section === POKER_TV_SECTIONS.pokerTv) self.pokerTvSectionData = sections
          else if (section === POKER_TV_SECTIONS.learn) self.learnSectionData = sections
          self.updateHomepageContinueWatchingData(section)
        } else {
          self.pokerTvSectionData = pokerTv
          self.learnSectionData = learn
          self.updateHomepageContinueWatchingData('poker_tv')
          self.updateHomepageContinueWatchingData('learn')
        }
        // updating the featured categories
        self.pokerTvFeaturedCategories = (self.pokerTvSectionData.find((item) => item.id === 'category') || {})?.data?.categoryData || []
        self.learnFeaturedCategories = (self.learnSectionData.find((item) => item.id === 'category') || {})?.data?.categoryData || []
      }
    } catch (error) {
      Logger.log(`Poker Tv fetchPokerTvHomeData error, sectionId ${section}, sectionType ${lang}`, error)
      self.hasInternet && self.rootStore.onApiError({ error, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvHomeData' })
    }
  }),

  fetchPokerTvSeriesDetailsV2: flow(function *(
    id: number, // groupid | subseriesid | seriesid
    section?: 'poker_tv' | 'learn' | '',
    lang?: AVAILABLE_LANG,
    contentType?: 'videos' | 'shorts',
    type?: 'category' | 'player' | 'tag' | 'sub_series' | 'series',
    subSeriesId?: number
  ) {
    try {
      const payloadType = type === 'player' || type === 'tag' || type === 'sub_series' ? type : 'series'
      const payload: Record<any, any> = {
        type: payloadType,
        id,
        section,
        content_type: contentType,
        lang,
        app_version: PACK_VERSION
      }

      if (payloadType === 'series' && subSeriesId) {
        payload.subSeriesId = subSeriesId
      } // this was needed to preset filter.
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

  postPokerTvVideoLiked: flow(function *(id: number, type: 'video' | 'category' | 'player' | 'tag', hasLiked: boolean) {
    try {
      const payload = {
        entityId: id,
        type,
        hasLiked
      }
      const response = yield Api.postPokerTvVideoLiked(payload)
      const data = response?.msg || {}
      return data || null
    } catch (error) {
      Logger.log('Poker Tv postPokerTvVideoLiked error', error)
    }

  }),

  postPokerTvShortsFired: flow(function *( shortsId: number ) {
    try {
      const response = yield Api.postPokerTvShortsFired({ shortsId })
      const data = response?.msg || {}
      return data || null
    } catch (error) {
      Logger.log('Poker Tv postPokerTvShortsFired error', error)
    }
  }),

  fetchVideoDetails: flow(function *({ videoId, subSeriesId, groupId, groupType, section, isBannerVideo, lang }) {
    try {
      const upcomingGroupType = (groupType === 'player' || groupType === 'tag') ? groupType : 'sub_series'
      const upcomingGroupId = (groupType === 'player' || groupType === 'tag') ? groupId : subSeriesId
      const payload = {
        video_id: videoId,
        upcoming_videos_group: upcomingGroupType,
        upcoming_videos_group_id: upcomingGroupId,
        lang: lang,
        section: section,
        isLiveVideo: isBannerVideo
      }
      const response = yield Api.getPokerTvVideoDetails(payload)
      if (response.msg) {
        return response.msg
      } else {
        return null
      }
    } catch (e) {
      Logger.log('error in fetching video details', e)
    }
  }),

  fetchShortsDetails: flow(function *({ shortId, subSeriesId, groupId, groupType, section, lang }) {
    try {
      const upcomingGroupType = (groupType === 'player' || groupType === 'tag') ? groupType : 'sub_series'
      const upcomingGroupId = (groupType === 'player' || groupType === 'tag') ? groupId : subSeriesId
      const payload = {
        short_id: shortId,
        upcoming_short_group: upcomingGroupType,
        upcoming_short_group_id: upcomingGroupId,
        lang,
        section
      }
      const response = yield Api.getPokerTvShortsDetails(payload)
      if (response.msg) {
        return response.msg
      } else {
        return null
      }
    } catch (e) {
      Logger.log('error in fetching shorts details', e)
      self.rootStore.onApiError({ e, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvShortsData' })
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
      Logger.log(`Poker Tv fetchFloaterButtonData error, lang ${lang}, section ${section}`, error)
    }
  }),

  fetchPokerTvSearchSuggestions: flow(function *(query: string, lang: 'en' | 'hi' | '', section: string) {
    try {
      const payload = {
        query,
        lang,
        homepage_type: section
      }
      const apiResp = yield Api.getSearchSuggestions(payload)
      if (apiResp.msg?.sections) {
        return apiResp.msg?.sections
      } else {
        return []
      }
    } catch (e) {
      Logger.log('[pokerTv]: error in fetchPokerTvSearchSuggestions', JSON.stringify(e))
      return []
    }
  }),

  fetchPokerTvSearchResults: flow(function *(
    query: string,
    userId: number,
    lang: 'en' | 'hi' | '',
    section: string,
    filter?: string,
    limit = 10,
    offset = 0){
    try {
      const payload = {
        query,
        user_id: userId,
        lang,
        content_group_type: filter?.toLowerCase(),
        homepage_type: section,
        size: limit,
        from: offset
      }
      const apiResp = yield Api.getSearchResults(payload)
      if (apiResp.msg ) {
        return apiResp.msg
      } else {
        return { hasNext: false, response: [] }
      }
    } catch (e) {
      Logger.log('[pokerTv]: error in fetchPokerTvSearchResults', JSON.stringify(e))
      return { hasNext: false, response: [] }
    }
  }),

  fetchPokerTvPlayersData: flow(function *(
    type?: 'video' | 'tag' | 'player' | 'category' | null,
    id?: number | null,
    section?: 'poker_tv' | 'learn' | '',
    lang?: 'en' | 'hi') {
    try {
      const params = {
        type,
        id,
        section,
        lang
      }
      const apiResp = yield Api.getPokerTvPlayersData(params)
      if (apiResp?.msg){
        return apiResp.msg?.players || []
      } else {
        return []
      }
    } catch (e) {
      Logger.log('[pokerTv]: error in fetchPokerTvPlayersData', JSON.stringify(e))
      self.rootStore.onApiError({ e, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvPlayersData' })
      return null
    }
  }),

  fetchPokerTvSearchDefaultData: flow(function *(lang?: 'en' | 'hi') {
    // needs review of api code internally.
    // and return not expected
    try {
      const params = {
        lang
      }
      const apiResp = yield Api.getPokerTvSearchDefaultData(params)
      if (apiResp?.msg){
        self.learnSectionsPlaceholder = apiResp.msg?.learnSections || []
        self.pokerTvSectionsPlaceholder = apiResp.msg?.pokerTvSections || []
        return apiResp.msg
      } else {
        return {}
      }
    } catch (e) {
      Logger.log('[pokerTv]: error in fetchPokerTvSearchDefaultData', JSON.stringify(e))
      self.hasInternet && self.rootStore.onApiError({ e, defaultError: 'getPokerTvDataFailed', sentryLogText: 'getPokerTvSearchDefaultData' })
      return null
    }
  }),

  postShortUserActivity: flow(function *(id){
    try {
      const payload = { short_id: id }
      const result = yield Api.postShortUserActivity(payload)
      if (result.msg.status === API_OK) {
        return true
      } else {
        Logger.log('PokerTvStore::postShortUserActivity - error')
        return false
      }
    } catch (error) {
      Logger.error(`PokerTvStore::postShortUserActivity - error: ${error}`, error)
      return false
    }
  }),

  postPopularSearch: flow(function *(query, contentGroupType, selectedTab){
    try {
      const payload = {
        query: query,
        content_group_type: contentGroupType,
        homepage_type: selectedTab
      }
      const result = yield Api.postPopularSearch(payload)
      if (result.msg.status === API_OK) {
        return true
      } else {
        Logger.log('PokerTvStore::postPopularSearch - error')
        return false
      }
    } catch (error) {
      Logger.error(`PokerTvStore::postPopularSearch - error: ${error}`, error)
      return false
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
            finished_video: lastVideoPlayed.finishedVideo,
            last_watched_timestamp: Date.now()
          }
          trackEventCleverTap(TRACK_EVENTS.WATCH_TIME_ENDED, self.rootStore.AuthStore, {
            video_name: lastVideoPlayed.videoName,
            video_url: lastVideoPlayed.videoUrl,
            subseries_name: lastVideoPlayed.subseriesName,
            series_name: lastVideoPlayed.seriesName,
            end_time: formatSecToHMS(lastVideoPlayed.videoDurationWatched ?? 0)
          })

          !payload.finished_video && self.setLastRecentVideo({
            ...lastVideoPlayed,
            id: payload?.video_id,
            lastWatchedTimestamp: payload.last_watched_timestamp,
            homeSection: self.selectedTab
          })

          const response = yield Api.postVideoWatchedActivityPokerTv(payload)
          const { kind } = response
          if (kind === API_OK) {
            // api success
          } else {
            self.clearLastRecentVideo()
            // api failure
          }
        }

        self.videosWatched = {}
      }
    } catch (error) {
      self.clearLastRecentVideo()
      Logger.log('Poker Tv post video watched error', error)
      Logger.error(JSON.stringify({ error, defaultError: 'somethingWentWrong', sentryLogText: 'postVideoWatchedActivityPokerTv' }), error)
    }
  }),

  updateWatchedVideos: function (videoData: {
    section?: 'learn' | 'poker_tv'
    videoId?: number
    seriesId?: number
    subSeriesId?: number
    videoDurationWatched?: number
    finishedVideo?: boolean
    subseriesName?: string
    seriesName?: string
    videoName?: string
    videoUrl?: string
    percentageCompleted?: number
  }): void {
    if (videoData?.videoId) {
      self.videosWatched[videoData.videoId] = videoData
    }
  },

  setShowPokerTvTransition: function (flag: boolean): void {
    self.showPokerTvTransition = flag
    self.showPokerTvTransitionFirstTime = false
  },

  setShowFloaterButton: function (flag: boolean): void {
    self.showFloaterButton = flag
  },

  setSeriesSelectedFilterId: function (id: null | number): void {
    self.seriesSelectedFilterId = id
  },

  setSeriesSelectedFilterTabName: function (tabName: null | 'ShortsSeries'|'VideosSeries'): void {
    self.seriesSelectedFilterTabName = tabName
  },

  setHasInternet: function (flag: boolean): void {
    self.hasInternet = flag
  },

  setLastRecentVideo: function (video: object): void {
    self.lastRecentVideo = video
  },

  clearLastRecentVideo: function (): void {
    self.lastRecentVideo = null
  },

  updateHomepageContinueWatchingData: function(section: 'poker_tv'| 'learn'): void {
    const sectionData = section === 'learn' ? self.learnSectionData :  self.pokerTvSectionData
    if (sectionData.length &&  self.lastRecentVideo?.homeSection === section) {
      const clonedSectionData = [...sectionData]
      const continueWatchingSectionIndex = clonedSectionData?.findIndex(item => item?.id === -99)
      const continueWatchingSection = clonedSectionData[continueWatchingSectionIndex]
      const continueWatchingVideosData = continueWatchingSection.data.subSeries[0].videos

      if (self.lastRecentVideo?.id && continueWatchingVideosData?.length) {

        const lastRecentVideoInHomeDataIndex = continueWatchingVideosData.findIndex(item => item?.id === self.lastRecentVideo.id)
        const lastRecentVideoInHomeData = continueWatchingVideosData?.[lastRecentVideoInHomeDataIndex]

        if (lastRecentVideoInHomeData) {
          const isLastRecentVideoInDeviceLatest = self.lastRecentVideo?.lastWatchedTimestamp > lastRecentVideoInHomeData.lastWatchedTimestamp
          if (isLastRecentVideoInDeviceLatest) {
            lastRecentVideoInHomeData.videoDurationWatched = self.lastRecentVideo.videoDurationWatched
            lastRecentVideoInHomeData.percentageCompleted = self.lastRecentVideo.percentageCompleted
          }

          const newContinueWatchingVideos = [
            lastRecentVideoInHomeData,
            ...continueWatchingVideosData.slice(0, lastRecentVideoInHomeDataIndex),
            ...continueWatchingVideosData.slice(lastRecentVideoInHomeDataIndex + 1)
          ]
          clonedSectionData[continueWatchingSectionIndex].data.subSeries[0].videos = newContinueWatchingVideos
        } else {

          const isLastRecentVideoInDeviceLatest = self.lastRecentVideo?.lastWatchedTimestamp > continueWatchingVideosData[0]?.lastWatchedTimestamp
          if (isLastRecentVideoInDeviceLatest) {
            continueWatchingVideosData.unshift(self.lastRecentVideo)
          }
        }

        if (section === 'learn') {
          self.learnSectionData = clonedSectionData
        } else {
          self.pokerTvSectionData = clonedSectionData
        }
      }
    }
  }
})

export const PokerTvModel = types
  .model('PokerTvStore' )
  .extend(withRootStore)
  .volatile(() => ({
    pokerTvSectionData: [],
    learnSectionData: [],
    selectedTab: POKER_TV_TAB_NAME[POKER_TV_TABS.pokerTv.name],
    videosWatched: {},
    pokerTvFeaturedCategories: [],
    learnFeaturedCategories: [],
    buttonData: {},
    // new flags
    seriesSelectedFilterId: null,
    seriesSelectedFilterTabName: null,
    showPokerTvTransition: false,
    showPokerTvTransitionFirstTime: true,
    pokerTvModalVisibility: false,
    showFloaterButton: false,
    learnSectionsPlaceholder: [],
    pokerTvSectionsPlaceholder: [],
    pokerTvHomeConfig: [],
    learnHomeConfig: [],
    buttonList: [],
    hasInternet: false,
    lastRecentVideo: null
  }))
  .actions(pokerTvActions)
