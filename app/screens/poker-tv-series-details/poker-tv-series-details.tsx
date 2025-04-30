import React from 'react'
import { PokerTvSeriesListingNavigator } from '../../navigation/poker-tv-series-navigator'
import { CARD_LAYOUT_TYPE } from '@constants'

interface PokerTvSeriesListingProps {
  route?: {
    params: {
      groupType: 'tag' | 'player' | 'category'
      groupId?: number
      seriesId: number
      subSeriesId: number
      sectionType: 'poker_tv'|'learn'

      tab?: 'VideosSeries' | 'ShortsSeries'
      seriesTitle?: string
      cardLayout?: CARD_LAYOUT_TYPE
      showViewLess: boolean
    }
  }
}

export const PokerTvSeriesDetails: React.FC<PokerTvSeriesListingProps> = (props) => {
  const {
    groupType = 'category',
    groupId = 0,
    seriesId = 0,
    subSeriesId,

    cardLayout,
    seriesTitle = '',
    tab = 'VideosSeries',
    showViewLess = false
  } = props.route?.params || {}

  return (
    <PokerTvSeriesListingNavigator
      cardLayout={cardLayout}
      groupId={groupId}
      groupType={groupType}
      seriesId={seriesId}
      subSeriesId={subSeriesId}
      tab={tab}
      title={seriesTitle}
      showViewLess={showViewLess}
    />
  )
}
