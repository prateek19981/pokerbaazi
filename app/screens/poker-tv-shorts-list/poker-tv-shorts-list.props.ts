import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
export interface Short {
  id: number
  tags?: string[]
  short_tags: any[]
  name?: string
  title: string
  description?: string
  youtube_id: string
  url: string
  thumbnail_url: string
  hosting: string
  video_duration?: string
  is_new: boolean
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
      fromSeriesGroup?: boolean
      showHeader?: boolean
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
    }
  }
}
export interface ListFilterComponentProps {
  onFilterPress: (item) => void
  selectedSubSeries: { id: number; description: string }
  pokerTvSeriesShortsList: {
    shortsList?: {
      sectionId: number
      id: number
      title: string
      description: string
      filterTitle: string
    }[]
  }
}
