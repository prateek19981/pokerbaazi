import { AVAILABLE_LANG } from '@constants'
import { Dispatch, Ref, SetStateAction } from 'react'
import { FlatList } from 'react-native'

export interface PokerTvShortsProps {
  route: {
    params: {
      groupType: 'category'|'player'|'tag'
      groupId: number
      shortsItem: Shorts
      subSeriesId: number
      subSeriesName: string
      seriesName: string
      isFromNps?: boolean
      fireCount: number
      selectedTabSection?: 'poker_tv' | 'learn'
    }
  }
}

export interface TagsRowProps {
  selectedTab: 'poker_tv'|'learn'
  tagsData: { id: number; name: string }[]
  onTagPress?: (tagItem: string) => void
  seriesName: string
  subSeriesId: number
  title: string
}

export interface Shorts {
  title: string
  description: string
  url: string
  youtubeId: string
  availableLang: AVAILABLE_LANG
  thumbnailUrl: string
  id: number
  hosting: string
  name: string
  tags?: { id: number; name: string } []
  fireCount?: number
}

export interface ShortsPlayerProps {
  item: Shorts
  index: number
  isCurrentlyVisible: boolean
  mute: boolean
  totalItems: number
  setMute: Dispatch<SetStateAction<boolean>>
  onError: () => void
  subSeriesName: string
  subSeriesId: number
  ref: Ref<FlatList>
  mappedSeriesName: string
  mappedSubSeriesName: string
  isFromNps?: boolean
  selectedTab: 'poker_tv'| 'learn'
  groupId: number
  groupType: 'tag' | 'player' | 'category'
}