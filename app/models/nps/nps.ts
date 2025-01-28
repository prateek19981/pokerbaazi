import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../extensions'
import { AVAILABLE_LANG } from '@constants'
import { Device, PACK_VERSION } from '@utils'
import { Api } from '@services'

export enum NPSSectionType {
  Carousel = 'carousel',
  ImagePlaceholder = 'imagePlaceholder',
  ImageData = 'imageWithData',
  CarouselData = 'carouselWithData',
  CarouselPlaceholder = 'carouselPlaceholder',
  ShortVideo = 'shorts',
  GridVideo = 'grid',
  LinearVideo = 'linear',
  VideoBanner = 'videoCarousel'
}

export const NPSModel = types
  .model('NPS')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    npsHomeSectionsConfig: [],
    activeTabData: {}
  }))
  .actions((self) => ({
    getNPSHomeSectionsConfig: flow(function *() {
      try {
        const staticConfigResponse = yield Api.getAppStaticConfig({ segmentKey: 'nps-users', isRelease: Device.isRelease })
        const data = JSON.parse(JSON.stringify(staticConfigResponse?.msg).replace(/\\\\n/g, '\\n'))
        self.npsHomeSectionsConfig = data?.sections || []
        self.npsHomeSectionsConfig = [...self.npsHomeSectionsConfig].sort((a: Record<string, never>, b: Record<string, never>) => a.order - b.order)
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
    })
  }))
