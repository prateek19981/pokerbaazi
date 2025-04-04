import { AVAILABLE_LANG, POKER_VIDEO_DETAILS_FROM_TYPE } from '../../constants/poker-tv.constants'

export interface PokerTvVideoDetailsProps {
  route: {
    params: {
      fromDeepLink?: boolean // Note: keep true for deep linking only.
      from?: POKER_VIDEO_DETAILS_FROM_TYPE
      sectionId: number
      subSeriesId: number
      video: Video
      sectionTitle: string
      selectedTabSection?: 'poker_tv' | 'section' // Note: only use this prop in case of deep link,
      isFromNps?: boolean
      groupType?: 'player'|'category'|'tag'
      groupId?: number
    }
  }
}

export interface TagsRowProps {
  tagsData: { id: number; name: string }[]
  onTagPress?: (tagItem: string) => void
  sectionTitleToUse: number
  subSeriesIdToUse: number
  title: string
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
  tags: string[]
  thumbnailUrl: string
  title: string
  url: string
  videoDuration?: string
  videoDurationWatched: any
  youtubeId: string
  groupId: number
  groupType: string
}
