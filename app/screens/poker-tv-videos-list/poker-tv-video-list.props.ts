import { CARD_LAYOUT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'

export interface Video {
  isNew?: boolean
  description: string
  hosting: string
  id: number
  percentageCompleted: number
  seriesId: number
  startingAt?: number // for live video
  video_tags: any[]
  subSeriesId: number
  tags: string[]
  thumbnailUrl: string
  title: string
  url: string
  videoDuration?: string
  videoDurationWatched: number
  youtubeId: string
}

export interface PokerTvSeriesInterface {
  route: {
    params: {
      from?: 'poker_tv'| 'learn'
      groupId?: number
      groupType?: 'category' | 'tag' | 'player'
      getSeriesData?: FunctionType
      seriesId?: number
      subSeriesId?: number
      isNps?: boolean
      cardLayout?: CARD_LAYOUT_TYPE
      fromSeriesGroup?: boolean
      showHeader?: boolean
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
    }
  }
}

export interface ListFilterComponentProps {
  onFilterPress: (item) => void
  selectedSubSeries: { id: number; description: string }
  pokerTvSeriesVideosList: {
    videosList?: {
      sectionId: number
      id: number
      title: string
      description: string
      filterTitle: string
    }[]
  }
}
