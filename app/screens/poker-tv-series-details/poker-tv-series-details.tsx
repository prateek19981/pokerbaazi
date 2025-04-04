import React, { useRef } from 'react'
import { PokerTvSeriesListingNavigator } from '../../navigation/poker-tv-series-navigator'
import { useStores } from '@models'
import { CARD_LAYOUT_TYPE } from '@constants'

interface PokerTvSeriesListingProps {
  route?: {
    params: {
      seriesId: number
      subSeriesId: number
      sectionType: 'poker_tv'|'learn'
      hideHeader?: boolean
      tab?: string
      seriesTitle?: string
      FooterComponent: React.FC
      setScrollY?: (n: number) => void
      cardLayout?: CARD_LAYOUT_TYPE
      groupType: 'tag' | 'player' | 'category'
      groupId?: number
      tabHeader?: React.JSX.Element
      showViewLess: boolean
    }
  }
  params?: {
    tab?: string
  }
}

export const PokerTvSeriesDetails = (props: PokerTvSeriesListingProps) => {
  const {
    seriesTitle = '',
    groupType = 'category',
    groupId = 0,
    tabHeader = null,

    seriesId = 0,
    subSeriesId,
    cardLayout,

    sectionType = 'poker_tv',
    setScrollY = (val) => null,
    FooterComponent,
    tab = 'VideosSeries',
    showViewLess = false
  } = props.route?.params || {}

  const store = useStores()

  const getSeriesData = useRef(async (seriesId: number, section = '', contentType: 'videos' | 'shorts' | '' = '') => {
    await store.PokerTvStore.fetchPokerTvSeriesDetails(
      seriesId,
      section,
      store.AppStateStore.appLanguage,
      contentType,
      groupType,
      subSeriesId
    )
  }).current

  return (
    <PokerTvSeriesListingNavigator cardLayout={cardLayout}
      getSeriesData={getSeriesData}
      sectionType={sectionType}
      seriesId={seriesId}
      subSeriesId={subSeriesId}
      FooterComponent={FooterComponent}
      setScrollY={setScrollY}
      groupType={groupType}
      groupId={groupId}
      tab={tab}
      title={ seriesTitle}
      tabHeader={tabHeader}
      showViewLess={showViewLess}
      {...props}
    />
  )
}
