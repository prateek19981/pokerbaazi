import React, { useState } from 'react'

import { CustomView } from '@components'
import { POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE, TITLE_TYPE } from '@constants'

import { styles } from './poker-tv-series.styles'
import { PokerTvSeriesHeader } from '../poker-tv-series-header'
import { PokerTvHorizontalContentList } from '../poker-tv-horizontal-content-list'
import { PokerTvCategoryList } from '../poker-tv-category-list/poker-tv-category-list'

type ActiveSeriesList = 'videos' | 'shorts'

export const PokerTvSeries = ({ series, tab }) => {
  const hasMixedContent = series?.subSeriesType === POKER_TV_SERIES_CONTENT_TYPE.MIX
  const [activeList, setActiveList] = useState<ActiveSeriesList>(
    hasMixedContent ? POKER_TV_SERIES_CONTENT_TYPE.VIDEOS : series?.subSeries?.[0]?.type,
  )
  const handlePress = (item: ActiveSeriesList) => {
    setActiveList(item)
  }
  const isFlattened = series?.isFlattened
  const firstSubSeriesItem = isFlattened ? series?.subSeries?.[0] : null
  const subSeriesCategories = firstSubSeriesItem ? series?.subSeries?.slice(1) : series?.subSeries

  return (
    <>
      {hasMixedContent && (
        <>
          <PokerTvSeriesHeader title={series?.title} activeList={activeList} onButtonPress={handlePress} tab={tab} showButtons={true} />
          <CustomView style={styles.Line} />
        </>
      )}
      {/* First item of the SubSeries (In a series, if isFlattened is true, first item should be displayed as a horizontal list */}
      {!!firstSubSeriesItem && (
        <PokerTvHorizontalContentList
          titleType={TITLE_TYPE.subTitle}
          title={firstSubSeriesItem.title}
          item={firstSubSeriesItem}
          listType={activeList}
          sectionId={series?.id}
          sectionTitle={series?.title}
          tab={tab}
          navigateTo={hasMixedContent ? POKER_TV_SERIES_NAVIGATION_TYPE.SERIES : POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES}
        />
      )}
      {/* Rendering subSeriesCategories */}
      {subSeriesCategories?.length > 0 && (
        <PokerTvCategoryList
          tab={tab}
          isCategory={false}
          collapsedSeriesTitle={series?.subTitle || series?.title}
          sectionTitle={series?.title}
          subSeriesCategoriesList={subSeriesCategories}
          sectionId={series.id}
          activeList={activeList}
          hasMixedContent={hasMixedContent}
        />
      )}
    </>
  )
}
