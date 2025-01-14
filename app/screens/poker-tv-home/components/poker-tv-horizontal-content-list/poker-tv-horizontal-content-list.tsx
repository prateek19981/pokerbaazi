import { useNavigation, useRoute } from '@react-navigation/native'
import { useStores } from '@models'
import React, { memo, useCallback, useRef } from 'react'
import { DATE_FORMAT, getCommonParams, getFormattedDate, parseString, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {
  POKER_TV_SERIES_CONTENT_TYPE,
  POKER_TV_SERIES_LISTING_TABS,
  POKER_TV_SERIES_NAVIGATION_TYPE,
  SNACKBAR_STATUS,
  TITLE_TYPE
} from '@constants'
import { PokerTvSectionHeader } from '../poker-tv-section-header/poker-tv-section-header'
import { FlatList } from 'react-native'
import { styles } from './poker-tv-horizontal-content-list.styles'
import { PokerTvShortsThumbnail } from '../../../poker-tv-shorts-list/components/poker-tv-shorts-thumbnail'
import { CustomView, VideoComponent, ViewAllCard } from '@components'
import { WebView } from 'react-native-webview'
import { useState } from 'react'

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

const renderPixelEventHtml = (eventName, eventData) => `
    <!DOCTYPE html>
    <html>
      <head>
        <script>
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        
          fbq('init', '2804302879867097');
          fbq('track', '${eventName}',${JSON.stringify(eventData)});
          
        </script>
      </head>
      <body></body>
    </html>
  `

const getEventData = async(item, store) => (
  {
    videoId: item?.id,
    videoTitle: item?.title,
    userName: parseString(store?.AuthStore?.userNickname),
    userId: parseString(store?.AuthStore?.userId),
    timeStamp: parseString(getFormattedDate(Date.now(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)),
    deviceParams: await getCommonParams()
  }
)
const ShortsList = ({ shorts = [], title, onViewAllPress, subSeriesId, sectionTitle }) => {
  const store = useStores()
  const navigation = useNavigation()
  const keyExtractor = (item) => `poker-tv-short-item-${item?.id}`
  const [pixelHtml, setPixelHtml] = useState('')

  const ListFooterComponent = useRef(() => shorts?.length >= 10 && <ViewAllCard onViewAllPress={onViewAllPress} type="shorts-horizontal-list" />).current

  const renderItem = useCallback(
    ({ item }) => {
      const onOverlayPress = async() => {
        if (store?.isLobbyConnected) {
          navigation.navigate('PokerTvShorts', { shortsItem: item, subSeriesId, subSeriesName: title, seriesName: sectionTitle })
          const eventData = await getEventData(item, store)
          setPixelHtml(renderPixelEventHtml('PokerTV_VideoViews', eventData))
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: 'pokerTv.errorNetworkPlayingVideoRedirect'
          })
        }
      }
      return (
        <>
          <PokerTvShortsThumbnail
            key={item.id}
            shortsData={item}
            onPress={onOverlayPress}
            containerStyle={styles.ShortsThumbnailContainer}
            imageCoverStyle={styles.ShortsThumbnailImage}
          />
          {pixelHtml !== '' && (
            <WebView
              originWhitelist={['*']}
              source={{ html: pixelHtml }}
              // eslint-disable-next-line react-native/no-inline-styles
              style={{ height: 0, width: 0 }}
              onLoad={() => setPixelHtml('')} // Reset HTML after loading
            />
          )}
        </>
      )
    },
    [shorts, store?.isLobbyConnected, pixelHtml]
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
  const [pixelHtml, setPixelHtml] = useState('')

  const keyExtractor = (item) => `poker-tv-video-item-${item?.id}`

  const ListFooterComponent = useRef(() => videos?.length >= 10 && <ViewAllCard onViewAllPress={onViewAllPress} type="videos-horizontal-list" />).current

  const renderItem = useCallback(
    ({ item, index }) => {
      const onOverlayPress = async() => {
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
          } else {
            navigation.navigate('PokerTvVideoDetails', params)
          }
          const eventData = await getEventData(item, store)
          setPixelHtml(renderPixelEventHtml('PokerTV_VideoViews', eventData))
        } else {
          store.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: 'pokerTv.errorNetworkPlayingVideoRedirect'
          })
        }
      }
      return (
        <>
          <VideoComponent
            overlay={{
              title: item?.title,
              thumbnail: { uri: item?.thumbnailUrl },
              duration: item?.videoDuration,
              showProgress: true,
              showPlayIcon: true,
              progress: item?.percentageCompleted || 0,
              onOverlayPress
            }}
            type={'videos-horizontal-list'}
            plotlineTestId={`${tab}_${sectionTitle}_${index}`}
          />
          {pixelHtml !== '' && (
            <WebView
              originWhitelist={['*']}
              source={{ html: pixelHtml }}
              // eslint-disable-next-line react-native/no-inline-styles
              style={{ height: 0, width: 0 }}
              onLoad={() => setPixelHtml('')} // Reset HTML after loading
            />
          )}
        </>
      )
    },
    [videos, route, store?.isLobbyConnected, pixelHtml]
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
      subseries_name: item.title
    })
    navigation.navigate('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: item?.id })
  }

  const navigateToVideoListing = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      series_name: sectionTitle,
      subseries_name: item.title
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
      {listType === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS
        ? (
          <VideosList
            tab={tab}
            videos={item?.videos}
            sectionId={sectionId}
            subSeriesId={item.id}
            sectionTitle={sectionTitle}
            onViewAllPress={handleNavigation}
            isFromNps={isFromNps}
          />
        )
        : (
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
