import {
  CollapsibleText,
  CustomFlatList,
  CustomView,
  HEADER_HEIGHT,
  LoadProgress,
  ScreenHeader,
  VideoComponent
} from '@components'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { styles } from './nps-new-updates-videos.styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { RefreshControl, ViewStyle } from 'react-native'
import { useStores } from '@models'
import { POKER_TV_SECTIONS, POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS } from '@constants'
import { PokerTvFilterRow } from '../../../poker-tv-series-details/components'
import { colors } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerTvEmptyListComponent } from '../../../poker-tv-home/components'

export interface Video {
  description: string
  hosting: string
  id: number
  percentageCompleted: number
  seriesId: number
  startingAt?: number // for live video
  subSeriesId: number
  tags: string[]
  thumbnailUrl: string
  title: string
  url: string
  videoDuration?: string
  videoDurationWatched: any
  youtubeId: string
}

interface PokerTvSeriesInterface {
  route?: {
    params?: {
      seriesId?: number
      subSeriesId?: number
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
      isNps?: boolean
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
}

export const NPSNewUpdatesVideoList = (props: PokerTvSeriesInterface) => {
  const navigation = useNavigation()
  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { pokerTvSeriesVideosList } = store.PokerTvStore
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const subSeriesId = props?.route?.params?.subSeriesId || 0
  const isNps = true

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        const response = await store.PokerTvStore?.fetchSubSeriesData(
          subSeriesId,
          'sub_series',
          store.AppStateStore.appLanguage,
          store.PokerTvStore?.selectedTab
        )
        setSelectedSubSeries(response)
        isInitialDataFetched.current = true
        setLoading(false)
      })()
    }, [])
  )

  useEffect(() => {
    const selected = pokerTvSeriesVideosList?.videosList?.find((item) => item?.id === subSeriesId)
    setSelectedSubSeries(selected || pokerTvSeriesVideosList?.videosList?.[0])
  }, [pokerTvSeriesVideosList])

  const renderItem = ({ item }: { item: Video }) => {
    const handleOverlayPress = () => {
      const params = {
        video: item,
        sectionTitle: selectedSubSeries?.title,
        sectionId: pokerTvSeriesVideosList?.id,
        subSeriesId: selectedSubSeries?.id,
        isFromNps: isNps
      }
      isNps && trackEventCleverTap(TRACK_EVENTS.NPS_PLAYER_STORIES_VIDEO_CLICKED, store.AuthStore, {
        video_name: item?.title,
        video_category: selectedSubSeries?.title,
        video_length: item?.videoDuration
      })
      navigation.navigate('PokerTvVideoDetails', params)
    }

    return (
      <CustomView testID={isNps ? `Player_stories_video_${item?.id}` : undefined} style={styles.ItemContainer}>
        <VideoComponent
          showOverlay
          type="videos-vertical-list"
          overlay={{
            thumbnail: { uri: item?.thumbnailUrl },
            title: item.title,
            duration: item.videoDuration,
            showPlayIcon: true,
            showProgress: true,
            progress: item.percentageCompleted,
            onOverlayPress: handleOverlayPress
          }}
        />
      </CustomView>
    )
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await store.PokerTvStore?.fetchSubSeriesData(
      subSeriesId,
      'sub_series',
      store.AppStateStore.appLanguage,
      store.PokerTvStore?.selectedTab
    )
    setRefreshing(false)
  }).current

  return (
    <CustomView style={styles.Container}>
      {isLoading
        ? (
          <LoadProgress />
        )
        : (
          <CustomFlatList
            data={selectedSubSeries?.videos}
            renderItem={renderItem}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={styles.ListContentContainer}
            style={styles.VideoList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <PokerTvEmptyListComponent
                lottieSource={images.image_poker_tv_no_content}
                errorInfo={translate('pokerTv.noContentAvailable')}
              />
            }
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
          />
        )}
    </CustomView>
  )
}
