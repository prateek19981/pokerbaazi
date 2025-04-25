import { CollapsibleText, CustomFlatList, CustomView, LoadProgress, ScreenHeader, VideoComponent } from '@components'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { styles } from './poker-tv-videos-list.styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { RefreshControl, ViewStyle } from 'react-native'
import { useStores } from '@models'
import { POKER_TV_SECTIONS, POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS } from '@constants'
import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { colors } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerTvEmptyListComponent } from '../poker-tv-home/components'
import { HEADER_HEIGHT } from '@constants'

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
  route: {
    params: {
      getSeriesData?: FunctionType
      seriesId?: number
      subSeriesId?: number
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
      isNps?: boolean
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
}

export const PokerTvVideosList = (props: PokerTvSeriesInterface) => {
  const navigation = useNavigation()
  const { showHeader = true, listStyle } = props
  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { pokerTvSeriesVideosList } = store.PokerTvStore
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const { getSeriesData, seriesId, subSeriesId, navigationType, isNps } = props.route.params

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        if (navigationType === POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES) {
          const response = await store.PokerTvStore?.fetchSubSeriesData(
            subSeriesId,
            'sub_series',
            store.AppStateStore.appLanguage,
            store.PokerTvStore?.selectedTab
          )
          setSelectedSubSeries(response)
        } else {
          await getSeriesData(seriesId, POKER_TV_SECTIONS.pokerTv, POKER_TV_SERIES_CONTENT_TYPE.VIDEOS)
        }
        isInitialDataFetched.current = true
        setLoading(false)
      })()
    }, [])
  )

  useEffect(() => {
    const selected = pokerTvSeriesVideosList?.videosList?.find((item) => item?.id === subSeriesId)
    setSelectedSubSeries(selected || pokerTvSeriesVideosList?.videosList?.[0])
  }, [pokerTvSeriesVideosList])

  const onFilterPress = (item) => {
    setSelectedSubSeries(item)
  }
  const renderItem = ({ item }: { item: Video }) => {
    const handleOverlayPress = () => {
      if (store?.isLobbyConnected) {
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
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorNetworkPlayingVideoRedirect'
        })
      }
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
    await getSeriesData(seriesId, POKER_TV_SECTIONS.pokerTv, POKER_TV_SERIES_CONTENT_TYPE.VIDEOS)
    setRefreshing(false)
  }).current

  const ListHeaderComponent = () => (
    <CustomView style={styles.DescriptionContainer}>
      {navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES && (
        <PokerTvFilterRow
          selectedSubSeriesId={selectedSubSeries?.id}
          filterData={pokerTvSeriesVideosList?.videosList}
          onFilterPress={onFilterPress}
        />
      )}
      <CollapsibleText
        numberOfLines={5}
        expandButtonText={'Read More'}
        collapseButtonText={'Read Less'}
        textStyle={styles.DescriptionStyle}
        text={selectedSubSeries?.description}
        collapseButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
        expandButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
      />
    </CustomView>
  )

  return (
    <CustomView style={styles.Container}>
      {showHeader && <ScreenHeader title={selectedSubSeries?.title} containerStyle={styles.HeaderContainerStyle} isModal={false} />}
      {isLoading
        ? (
          <LoadProgress />
        )
        : (
          <CustomFlatList
            data={selectedSubSeries?.videos}
            renderItem={renderItem}
            contentContainerStyle={styles.ListContentContainer}
            style={{ ...styles.VideoList, ...listStyle }}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={selectedSubSeries?.videos?.length && ListHeaderComponent}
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
