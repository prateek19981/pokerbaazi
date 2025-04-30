import React, { useCallback, useState } from 'react'

import { CustomFlatList, CustomImageBackground, CustomView } from '@components'
import { POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS } from '@constants'

import { styles } from './poker-tv-media-list-horizontal.styles'
import { PokerTvMixTab } from '../poker-tv-mix-tab'
import { PokerTvMediaListHeader } from '../poker-tv-media-list-header'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useStores } from '@models'

import { PokerTvHorizontalVideo } from '../poker-tv-horizontal-video'
import { PokerTvShortsListCard } from '../poker-tv-shorts-list-card'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'

type ActiveSeriesList = 'videos' | 'shorts'
export interface PokerTvMediaHorizontalListProps {
  screenName: 'PokerTvMain' | 'Learn'
  series?: Record<string, any>
  configData?:  Record<string, any>
  testID: string
}

export const PokerTvMediaHorizontalList: React.FunctionComponent<PokerTvMediaHorizontalListProps> = observer(({ series, configData, testID, screenName}) => {
  const navigation = useNavigation()
  const hasMixedContent = series?.subSeriesType === POKER_TV_SERIES_CONTENT_TYPE.MIX
  const [activeList, setActiveList] = useState<ActiveSeriesList>(
    hasMixedContent ? POKER_TV_SERIES_CONTENT_TYPE.VIDEOS : series?.subSeries?.[0]?.type
  )
  const store = useStores()
  const configDataObj = configData?.data
  const headerTitle = configData?.sectionTitle
  const firstSubSeriesItem = series?.subSeries?.[0]
  const videoList = firstSubSeriesItem?.videos?.slice(0, configDataObj?.count ?? 4) || []
  const shortList = firstSubSeriesItem?.shorts?.slice(0, configDataObj?.count ?? 4) || []
  const backgroundUrl = configDataObj?.backgroundImageUrl || ''

  const handlePress = (item: ActiveSeriesList) => {
    setActiveList(item)
  }

  const navigateToVideoListing = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      section: 'Horizontal List',
      section_title: headerTitle,
      series_name: series?.title,
      series_id: series?.id,
      sub_series_id: firstSubSeriesItem?.id,
      tab: activeList
    })
    navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: firstSubSeriesItem?.id })
  }

  const navigateToShortsListing = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      section: 'Horizontal List',
      section_title: headerTitle,
      series_name: series?.title,
      series_id: series?.id,
      sub_series_id: firstSubSeriesItem?.id,
      tab: activeList
    })

    navigation.navigate('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: firstSubSeriesItem?.id })
  }
  const navigateToSeriesListing = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      section: 'Horizontal List',
      section_title: headerTitle,
      series_name: series?.title,
      series_id: series?.id,
      tab: activeList
    })
    navigation.navigate('PokerTvSeriesDetails', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES, seriesId: series?.id,
      seriesTitle: headerTitle, tab: activeList === 'videos' ? 'VideosSeries' : 'ShortsSeries' })
  }

  const navigationTo = (): void => {
    hasMixedContent
      ? navigateToSeriesListing()
      : activeList === 'videos'
        ? navigateToVideoListing()
        : navigateToShortsListing()
  }
  const ShortsList = ({ shorts = [], title, subSeriesId, sectionTitle }): React.JSX.Element => {
    const keyExtractor = (item) => `poker-tv-short-item-${item?.id}`
    const ItemSeparatorComponent = (): React.JSX.Element => (
      <CustomView style={styles.ItemSeparator} />
    )

    const renderItem = useCallback(
      ({ item }) => {
        const onOverlayPress = () => {
          if (store?.PokerTvStore?.hasInternet) {
            trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
              source: screenName,
              section: 'Horizontal List',
              section_title: headerTitle,
              sub_series_id: subSeriesId,
              shorts: item
            })
            navigation.navigate('PokerTvShorts', { shortsItem: item, subSeriesId, subSeriesName: title, seriesName: sectionTitle })
          } else {
            store.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'pokerTv.errorNetworkPlayingVideoRedirect'
            })
          }
        }
        return (
          <PokerTvShortsListCard key={item.id} shortsData={item}  onPress={onOverlayPress} isFromNpsHome={false}/>
        )
      },
      [shorts, store?.PokerTvStore?.hasInternet]
    )

    return (
      <CustomFlatList
        keyExtractor={keyExtractor}
        data={shorts}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        ItemSeparatorComponent={() => <ItemSeparatorComponent />}
      />
    )
  }
  const VideosList = ({ videos = [], sectionId = 0, sectionTitle = '', subSeriesId = 0, isFromNps = false }) => {
    const route = useRoute()
    const keyExtractor = (item) => `poker-tv-video-item-${item?.id}`

    const renderItem = useCallback(
      ({ item }) => {
        const onOverlayPress = () => {
          if (store?.PokerTvStore?.hasInternet) {
            const params: ObjectType = {
              video: item,
              subSeriesId,
              isFromNps
            }
            if (item?.groupId) { params.groupId = item?.groupId}
            if (item?.groupType) { params.groupType = item?.groupType}
            trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
              source: screenName,
              section: 'Horizontal List',
              section_title: headerTitle,
              sub_series_id: subSeriesId,
              video: item
            })
            if (route.name === 'PokerTvVideoDetails') {
              navigation?.replace('PokerTvVideoDetails', params)
            } else navigation.navigate('PokerTvVideoDetails', params)
          } else {
            store.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'pokerTv.errorNetworkPlayingVideoRedirect'
            })
          }
        }
        return (
          <PokerTvHorizontalVideo
            item={item}
            showProgress= {true}
            progress={ item?.percentageCompleted || 0}
            onOverlayPress={onOverlayPress}
          />
        )
      },
      [videos, route, store?.PokerTvStore?.hasInternet]
    )

    return (
      <CustomFlatList
        keyExtractor={keyExtractor}
        data={videos}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainerVideo}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
      />
    )
  }

  return (
    <CustomImageBackground
      testID={testID}
      source={{ uri: backgroundUrl }}
      style={backgroundUrl === '' ? styles.MediaContainerWithoutBackground : styles.MediaBackgroundContainer}
      resizeMode={'stretch'}
    >
      <PokerTvMediaListHeader title={headerTitle} navigateTo={navigationTo} testID={`${testID}-title`} />
      {hasMixedContent && (
        <PokerTvMixTab
          testID={testID}
          activeList={activeList}
          onButtonPress={handlePress}
          showButtons={true}
        />
      )}
      {firstSubSeriesItem && (
        <CustomView style={styles.MediaContainer}>
          {activeList === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS ? (
            <VideosList videos={videoList} sectionId={series?.id} subSeriesId={firstSubSeriesItem.id} />
          ) : (
            <ShortsList
              shorts={shortList}
              subSeriesId={firstSubSeriesItem.id}
              title={firstSubSeriesItem.title}
              sectionTitle={series?.title}
            />
          )}
        </CustomView>
      )}
    </CustomImageBackground>
  )
})
