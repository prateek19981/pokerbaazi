import { AVAILABLE_LANG, POKER_VIDEO_DETAILS_FROM_TYPE } from '../../constants/poker-tv.constants'

export type TPokerTvVideoGroupType = 'player' | 'category' | 'tag'

export interface PokerTvVideoDetailsProps {
  route: {
    params: {
      fromDeepLink?: boolean // Note: keep true for deep linking only.
      from?: POKER_VIDEO_DETAILS_FROM_TYPE
      sectionId: number
      subSeriesId: number
      video: Video
      sectionTitle: string
      selectedTabSection?: 'poker_tv' | 'learn' // Note: only use this prop in case of deeplink,
      isFromNps?: boolean
      groupType?: TPokerTvVideoGroupType
      groupId?: number
      isBannerVideo?: boolean
    }
  }
}

export interface TagsRowProps {
  tagsData: { id: number; name: string }[]
  onTagPress?: (tagItem: string) => void
  sectionTitleToUse: string
  subSeriesIdToUse: string
  title: string
  selectedTab: string
}

export interface Video {
  description: string
  availableLang: AVAILABLE_LANG
  hosting: string
  id: number
  percentageCompleted: number
  seriesId: number
  startingAt?: number // for live video
  subSeriesId: number
  tags: { id: number; name: string }[]
  thumbnailUrl: string
  title: string
  url: string
  videoDuration?: string
  videoDurationWatched: string
  youtubeId: string
  groupId: number
  groupType: string
  likeCount: number
  hasLiked: boolean
  mappedSeries?: string
  mappedSeriesName?: string[]
  mappedSubSeries?: string
  mappedSubSeriesName?: string[]
}
