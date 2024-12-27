import { useNavigation, useRoute } from '@react-navigation/native'
import { useStores } from '@models'
import React, { memo, useCallback, useRef } from 'react'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {
  POKER_TV_SERIES_CONTENT_TYPE,
  POKER_TV_SERIES_LISTING_TABS,
  POKER_TV_SERIES_NAVIGATION_TYPE,
  SNACKBAR_STATUS,
  TITLE_TYPE,
} from '@constants'
import { PokerTvSectionHeader } from '../poker-tv-section-header/poker-tv-section-header'
import { FlatList } from 'react-native'
import { styles } from './poker-tv-horizontal-content-list.styles'
import { PokerTvShortsThumbnail } from '../../../poker-tv-shorts-list/components/poker-tv-shorts-thumbnail'
import { CustomView, VideoComponent, ViewAllCard } from '@components'

interface GenericListProps {
  title: string
  item: {
    videos: any[]
    shorts: any[]
    id: number
    title: string
    description: string
  }
  listType: 'videos' | 'shorts'
  titleType: TITLE_TYPE
  sectionId: number
  sectionTitle: string
  tab: string
  navigateTo?: POKER_TV_SERIES_NAVIGATION_TYPE
  isFromNps?: boolean
}

const ShortsList = ({ shorts = [], title, onViewAllPress, subSeriesId, sectionTitle }) => {
  const store = useStores()
  const navigation = useNavigation()
  const keyExtractor = (item) => `poker-tv-short-item-${item?.id}`

  const ListFooterComponent = useRef(() => {
    return shorts?.length >= 10 && <ViewAllCard onViewAllPress={onViewAllPress} type="shorts-horizontal-list" />
  }).current

  const renderItem = useCallback(
    ({ item }) => {
      const onOverlayPress = () => {
        if (store?.isLobbyConnected) {
          navigation.navigate('PokerTvShorts', { shortsItem: item, subSeriesId, subSeriesName: title, seriesName: sectionTitle })
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: `pokerTv.errorNetworkPlayingVideoRedirect`,
          })
        }
      }
      return (
        <PokerTvShortsThumbnail
          key={item.id}
          shortsData={item}
          onPress={onOverlayPress}
          containerStyle={styles.ShortsThumbnailContainer}
          imageCoverStyle={styles.ShortsThumbnailImage}
        />
      )
    },
    [shorts, store?.isLobbyConnected],
  )

  return (
    <FlatList
      keyExtractor={keyExtractor}
      data={shorts}
      renderItem={renderItem}
      contentContainerStyle={styles.ListContentContainer}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      ListFooterComponent={ListFooterComponent}
      removeClippedSubviews={true}
      maxToRenderPerBatch={3}
    />
  )
}

const VideosList = ({ videos = [], sectionId = 0, sectionTitle = '', subSeriesId = 0, tab, onViewAllPress, isFromNps }) => {
  const navigation = useNavigation()
  const store = useStores()
  const route = useRoute()

  const keyExtractor = (item) => `poker-tv-video-item-${item?.id}`

  const ListFooterComponent = useRef(() => {
    return videos?.length >= 10 && <ViewAllCard onViewAllPress={onViewAllPress} type="videos-horizontal-list" />
  }).current

  const renderItem = useCallback(
    ({ item, index }) => {
      const onOverlayPress = () => {
        if (store?.isLobbyConnected) {
          const params = {
            video: item,
            sectionId,
            sectionTitle,
            subSeriesId,
            isFromNps
          }
          if (route.name === 'PokerTvVideoDetails') {
            navigation?.replace('PokerTvVideoDetails', params)
          } else navigation.navigate('PokerTvVideoDetails', params)
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: `pokerTv.errorNetworkPlayingVideoRedirect`,
          })
        }
      }
      return (
        <VideoComponent
          overlay={{
            title: item?.title,
            thumbnail: { uri: item?.thumbnailUrl },
            duration: item?.videoDuration,
            showProgress: true,
            showPlayIcon: true,
            progress: item?.percentageCompleted || 0,
            onOverlayPress,
          }}
          type={'videos-horizontal-list'}
          plotlineTestId={`${tab}_${sectionTitle}_${index}`}
        />
      )
    },
    [videos, route, store?.isLobbyConnected],
  )

  return (
    <FlatList
      keyExtractor={keyExtractor}
      data={videos}
      renderItem={renderItem}
      contentContainerStyle={styles.ListContentContainer}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      ListFooterComponent={ListFooterComponent}
      removeClippedSubviews={true}
      maxToRenderPerBatch={3}
    />
  )
}

const GenericList = (props: GenericListProps) => {
  const {
    title = '',
    item = { videos: [], shorts: [], id: 0, title: '', description: '' },
    listType = 'videos',
    titleType,
    sectionId = 0,
    sectionTitle = '',
    tab = '',
    navigateTo,
    isFromNps = false
  } = props

  const navigation = useNavigation()
  const store = useStores()

  const navigateToShortsListing = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      series_name: sectionTitle,
      subseries_name: item.title,
    })
    navigation.navigate('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: item?.id })
  }

  const navigateToVideoListing = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      series_name: sectionTitle,
      subseries_name: item.title,
    })
    navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: item?.id, isNps: isFromNps })
  }

  const handleNavigation = () => {
    if (navigateTo === POKER_TV_SERIES_NAVIGATION_TYPE.SERIES) {
      navigation.navigate('PokerTvSeriesDetails', { tab: listType, seriesTitle: sectionTitle, seriesId: sectionId, subSeriesId: item?.id })
    } else {
      listType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS ? navigateToVideoListing() : navigateToShortsListing()
    }
  }

  const showViewAllButton =
    (listType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS && item?.videos?.length > 3) ||
    (listType === POKER_TV_SERIES_CONTENT_TYPE.SHORTS && item?.shorts?.length > 3)
  const showListHeader =
    (listType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS && item?.videos?.length > 0) ||
    (listType === POKER_TV_SERIES_CONTENT_TYPE.SHORTS && item?.shorts?.length > 0)

  return (
    <>
      {showListHeader && (
        <PokerTvSectionHeader
          showButton={showViewAllButton}
          tab={tab}
          sectionTitle={sectionTitle}
          titleType={titleType}
          headerTitle={title}
          navigateTo={handleNavigation}
        />
      )}
      {listType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS ? (
        <VideosList
          tab={tab}
          videos={item?.videos}
          sectionId={sectionId}
          subSeriesId={item.id}
          sectionTitle={sectionTitle}
          onViewAllPress={handleNavigation}
          isFromNps={isFromNps}
        />
      ) : (
        <ShortsList
          shorts={item?.shorts}
          subSeriesId={item.id}
          title={title}
          sectionTitle={sectionTitle}
          onViewAllPress={handleNavigation}
        />
      )}
      {showListHeader && <CustomView style={styles.Gap} />}
    </>
  )
}

export const PokerTvHorizontalContentList = memo(GenericList)
