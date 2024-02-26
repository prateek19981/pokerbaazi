import React, { useMemo, useRef } from 'react'
import { FlatList } from 'react-native'

import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { VideoComponent, ViewAllCard } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_LISTING_TABS, POKER_TV_SERIES_NAVIGATION_TYPE, TITLE_TYPE } from '@constants'
import { styles } from './poker-tv-category-list.styles'
import { PokerTvSectionHeader } from '../poker-tv-section-header/poker-tv-section-header'

export const PokerTvCategoryList = ({
  activeList,
  subSeriesCategoriesList = [],
  collapsedSeriesTitle,
  sectionTitle = '',
  isCategory = false,
  sectionId = 0,
  tab,
  hasMixedContent,
}) => {
  const navigation = useNavigation()
  const store = useStores()

  // Separating video and shorts categories
  const [videoCategories, shortsCategories] = useMemo(() => {
    const videoCategories = []
    const shortsCategories = []
    subSeriesCategoriesList?.forEach((item) => {
      if (item?.videos?.length) {
        videoCategories.push(item)
      }
      if (item?.shorts?.length) {
        shortsCategories.push(item)
      }
    })
    return [videoCategories, shortsCategories]
  }, [subSeriesCategoriesList])

  const showCategoryListHeader =
    (activeList === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS && videoCategories?.length > 0) ||
    (activeList === POKER_TV_SERIES_CONTENT_TYPE.SHORTS && shortsCategories?.length > 0)
  const showCategoryListHeaderViewAllButton =
    (activeList === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS && videoCategories?.length > 3) ||
    (activeList === POKER_TV_SERIES_CONTENT_TYPE.SHORTS && shortsCategories?.length > 3)

  const navigateToSeriesListing = (index: number, viewAllPressed = false) => {
    return () => {
      const item = subSeriesCategoriesList[index]
      trackEventCleverTap(
        viewAllPressed
          ? TRACK_EVENTS.VIEW_ALL
          : activeList === POKER_TV_SERIES_LISTING_TABS.videos.name
            ? TRACK_EVENTS.VIDEO_CATEGORY_CLICKED
            : TRACK_EVENTS.SHORTS_CATEGORY_CLICKED,
        store.AuthStore,
        {
          series_name: sectionTitle,
          screen_name: sectionTitle,
          subseries_name: item.title,
        },
      )

      if (hasMixedContent || viewAllPressed) {
        navigation.navigate('PokerTvSeriesDetails', {
          tab: activeList || POKER_TV_SERIES_LISTING_TABS.videos.name,
          seriesId: sectionId,
          seriesTitle: sectionTitle,
          subSeriesId: item?.id,
        })
      } else if (item?.videos?.length > 0) {
        navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: item?.id })
      } else if (item?.shorts?.length > 0) {
        navigation.navigate('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: item?.id })
      }
    }
  }

  const keyExtractor = (item, index) => `poker-tv-category-item-${item?.title}${index}`

  const ListFooterComponent = useRef(() => {
    return subSeriesCategoriesList?.length >= 10 && <ViewAllCard type="sub-series" onViewAllPress={navigateToSeriesListing(0)} />
  }).current

  const renderItem = ({ item, index }) => {
    return (
      item?.[activeList]?.length > 0 && (
        <VideoComponent
          key={`poker-tv-video-item-${item?.id}`}
          overlay={{
            title: item?.title,
            thumbnail: { uri: item?.thumbnailUrl },
            numberOfVideos: isCategory ? 0 : item?.type === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS ? item?.videosCount : item?.shortsCount,
            onOverlayPress: navigateToSeriesListing(index),
          }}
          type={'sub-series'}
          plotlineTestId={index === 0 ? `${tab}-${sectionTitle}-${index}` : ''}
        />
      )
    )
  }

  return (
    <>
      {!!showCategoryListHeader && (
        <PokerTvSectionHeader
          titleType={isCategory ? TITLE_TYPE.mainTitle : TITLE_TYPE.subTitle}
          tab={tab}
          sectionTitle={sectionTitle}
          headerTitle={isCategory ? sectionTitle : collapsedSeriesTitle}
          navigateTo={navigateToSeriesListing(0, true)}
          showButton={showCategoryListHeaderViewAllButton}
        />
      )}
      <FlatList
        keyExtractor={keyExtractor}
        data={subSeriesCategoriesList}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        style={styles.ListContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        ListFooterComponent={ListFooterComponent}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
      />
    </>
  )
}
