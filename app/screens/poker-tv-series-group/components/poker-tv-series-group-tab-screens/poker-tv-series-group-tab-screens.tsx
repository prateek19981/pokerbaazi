import React from 'react'
import { CustomView } from '@components'
import { VideoSeries } from '../poker-tv-series-group-video-listing'
import { ShortsSeries } from '../poker-tv-series-group-shorts-listing'
import { styles } from './poker-tv-series-group-tab-screens.styles'
interface PokerTvSeriesGroupTabScreens {
  tabName: 'VideosSeries' | 'ShortsSeries'
  groupType: 'category' | 'tag' | 'player'
  section: 'poker_tv' | 'learn'
  groupName: string
  groupId: number
  seriesId: number
  subSeriesId: number
  setDefaultSubSeriesIdForShare: React.Dispatch<React.SetStateAction<number>>
}

export const PokerTvSeriesGroupTabScreens: React.FC<PokerTvSeriesGroupTabScreens> = (props) => {
  const { groupType, groupId, seriesId, subSeriesId, tabName, section, groupName, setDefaultSubSeriesIdForShare } = props
  const SeriesListing = tabName === 'VideosSeries' ? VideoSeries : ShortsSeries
  return (
    <SeriesListing
      groupName={groupName}
      section={section}
      groupId={groupId}
      groupType={groupType}
      seriesId={seriesId}
      subSeriesId={subSeriesId}
      setDefaultSubSeriesIdForShare={setDefaultSubSeriesIdForShare}
    />
  )
}
