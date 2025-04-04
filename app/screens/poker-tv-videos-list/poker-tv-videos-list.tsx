import {
  CustomText,
  CustomView,
  PokerTvNetworkError,
  ReanimatedFlatList,
  ScreenHeader
} from '@components'
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { styles } from './poker-tv-videos-list.styles'
import { useNavigation } from '@react-navigation/native'
import { NativeScrollEvent, NativeSyntheticEvent, RefreshControl, ViewStyle } from 'react-native'
import { HEADER_HEIGHT } from '@constants'
import { useStores } from '@models'
import {
  CARD_LAYOUT_TYPE,
  HEIGHT_ANIMATION_OFFSET,
  POKER_TV_SERIES_CONTENT_TYPE,
  POKER_TV_SERIES_NAVIGATION_TYPE,
  SNACKBAR_STATUS,
  TAB_HEIGHT_FILTER_SERIES_SCREENS,
  TAB_HEIGHT_SERIES_NAVIGATOR
} from '@constants'
import { colors } from '@theme'
import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { FlatList, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerTvVideoListCard } from '../poker-tv-home/components'
import { PokerTvNoContent } from './components'
import { PokerTvVideoListExpandedCard } from '../poker-tv-home/components/poker-tv-video-list-expanded-card'
import * as Loader from '../poker-tv-home/components/loader/loader'
export interface Video {
  isNew?: boolean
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
      groupId: number
      groupType: 'category'|'tag'|'player'
      getSeriesData?: FunctionType
      seriesId?: number
      subSeriesId?: number
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
      isNps?: boolean
      setScrollY?: (n: number) => void
      FooterComponent?: React.FC
      cardLayout?: CARD_LAYOUT_TYPE
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
  scrollHandler?: ((event: NativeSyntheticEvent<NativeScrollEvent>) => void)
  initialPadding?: number
  scrollY?: SharedValue<number>
  fromSeriesGroup: boolean
}
const ListFilterComponent: React.FC<{
  initialPadding: number
  scrollY: SharedValue<number>
  navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
  onFilterPress: (item) => void
  selectedSubSeries: { id: number; description: string }
  pokerTvSeriesVideosList: { videoList?: {
    sectionId: number
    id: number
    title: string
    description: string
    filterTitle: string
  }[] }
}> = memo(({ selectedSubSeries, pokerTvSeriesVideosList, onFilterPress, initialPadding,  scrollY }) => {
  const style = useAnimatedStyle(() => ({
    top: interpolate(
      scrollY.value,
      [0, initialPadding - HEADER_HEIGHT - TAB_HEIGHT_SERIES_NAVIGATOR],
      [initialPadding, HEADER_HEIGHT + TAB_HEIGHT_SERIES_NAVIGATOR],
      Extrapolation.CLAMP
    ),
    zIndex: 20
  }))
  return (
    <Animated.View style={[styles.DescriptionContainer, style]}>
      <PokerTvFilterRow
        selectedSubSeriesId={selectedSubSeries?.id}
        filterData={pokerTvSeriesVideosList?.videosList}
        onFilterPress={onFilterPress}
      />
    </Animated.View>
  )
})

export const PokerTvVideosList = (props: PokerTvSeriesInterface) => {
  const navigation = useNavigation()
  const defaultSharedValue = useSharedValue(0)
  const animFlatlistRef = useRef<Animated.FlatList<FlatList> | null>(null)
  const { showHeader = true, listStyle, scrollHandler, initialPadding = 0, scrollY = defaultSharedValue } = props
  const { getSeriesData, groupType, groupId, seriesId, subSeriesId, navigationType, isNps, FooterComponent, fromSeriesGroup, cardLayout = CARD_LAYOUT_TYPE.EXPANDED_THUMBNAIL } = props.route.params
  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { pokerTvSeriesVideosList, setSeriesSelectedFilterId, clearPokerTvSeriesVideosList } = store.PokerTvStore
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)
  const [sliceCount, setSliceCount] = useState(4)
  const videoData = useMemo(() => (!FooterComponent)
    ? selectedSubSeries?.videos
    : (selectedSubSeries?.videos || []).slice(0, Math.min(sliceCount, selectedSubSeries?.videos?.length || 0))
  , [selectedSubSeries, sliceCount, FooterComponent])

  const Card = ( cardLayout === CARD_LAYOUT_TYPE.TINY_THUMBNAIL || fromSeriesGroup) ?  PokerTvVideoListCard : PokerTvVideoListExpandedCard
  const isFromSeriesGroup = Boolean(scrollHandler)

  const getInitialData = async () => {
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
      await getSeriesData(seriesId, store.PokerTvStore?.selectedTab, POKER_TV_SERIES_CONTENT_TYPE.VIDEOS)
      // fix for initial data not set. fix this dependency on store in phase 2
      const initialSubSeries = store.PokerTvStore?.pokerTvSeriesVideosList?.videosList?.[0]
      setSelectedSubSeries(initialSubSeries)
    }
    isInitialDataFetched.current = true
    setLoading(false)
  }

  const clearData = () => {
    if (navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES) {
      clearPokerTvSeriesVideosList()
    }
  }

  useEffect(() => {
    getInitialData()
    return () => {
      clearData()
    }
  }, [])

  useEffect(() => {
    if (pokerTvSeriesVideosList?.videosList?.length) {
      // done to prevent the re-initialization of filter
      const selectedCachedFilter = pokerTvSeriesVideosList?.videosList?.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selected = pokerTvSeriesVideosList?.videosList?.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries( selectedCachedFilter || selected || pokerTvSeriesVideosList?.videosList?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesVideosList])

  useEffect(() => {
    if (selectedSubSeries?.id) {
      setSeriesSelectedFilterId(selectedSubSeries?.id)
    }
  }, [selectedSubSeries])

  const initialScroll = (): void => {
    animFlatlistRef.current?.scrollToOffset({
      animated: false,
      offset: Math.min(scrollY.value,
        initialPadding - TAB_HEIGHT_SERIES_NAVIGATOR - TAB_HEIGHT_FILTER_SERIES_SCREENS - HEIGHT_ANIMATION_OFFSET ) }) // offset.
  }

  const onFilterPress = (item) => {
    setSliceCount(4)
    setSelectedSubSeries(item)
    initialScroll()
  }

  const renderItem = ({ item }: { item: Video }) => {
    const handleOverlayPress = () => {
      if (store?.isLobbyConnected) {
        const params = {
          video: item,
          sectionTitle: selectedSubSeries?.title,
          sectionId: pokerTvSeriesVideosList?.id,
          subSeriesId: selectedSubSeries?.id,
          isFromNps: isNps,
          groupId,
          groupType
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
        <CustomView style={styles.CardContainer}>
          <Card
            description={item?.description}
            duration={item?.videoDuration || ''}
            isNew={!!item?.isNew}
            thumbnailUrl={item?.thumbnailUrl}
            title={item?.title}
            progress={item?.percentageCompleted}
            showProgress={true}
            onPress={handleOverlayPress}
          />
        </CustomView>
      </CustomView>
    )
  }

  const onRefresh = async () => {
    setRefreshing(true)
    selectedSubSeriesRef.current = selectedSubSeries
    await getInitialData()
    // need to set the new value, but useEffect is taking care of this
    setRefreshing(false)
  }

  const INITIAL_POSITION_OFFSET = initialPadding - TAB_HEIGHT_SERIES_NAVIGATOR - TAB_HEIGHT_FILTER_SERIES_SCREENS + HEADER_HEIGHT // - HEIGHT_ANIMATION_OFFSET
  const offsetOfEmptyStates =  POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES === navigationType
    ? 0
    : initialPadding < 150
      ? 100
      : -Math.min(scrollY.value, INITIAL_POSITION_OFFSET )

  const isFilterPresent = !!selectedSubSeries?.videos?.length && navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES
  const isHeaderDecriptionVisible = selectedSubSeries?.description && !isFromSeriesGroup
  // moving this in the no content ui is causing bugs.
  if (isInitialDataFetched.current && !store.isLobbyConnected && !videoData?.length) {
    return (
      <PokerTvNetworkError
        onRetry={onRefresh}
        isFlex={navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES}
        showHeader={navigationType === POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES}
      />
    )
  }
  return (
    <CustomView style={styles.Container}>
      {showHeader && <ScreenHeader title={selectedSubSeries?.title} containerStyle={styles.HeaderContainerStyle} isModal={false} />}
      {
        isLoading
          ? (
            <CustomView style={[styles.FullScreenFlex, { marginTop: offsetOfEmptyStates } ]}>
              <Loader.ListingLoaderScreen isGroup={Boolean(scrollHandler)} />
            </CustomView>
          )
          : !videoData?.length
            ? (<CustomView style={[styles.FullScreenFlex, { paddingTop: Math.max((initialPadding - scrollY.value), 0) }]}>
              <PokerTvNoContent/>
            </CustomView>            )
            : <CustomView style={[styles.ListContainer, listStyle]}>
              {isFilterPresent && <ListFilterComponent
                initialPadding={initialPadding}
                scrollY={scrollY}
                onFilterPress={onFilterPress}
                pokerTvSeriesVideosList={pokerTvSeriesVideosList}
                selectedSubSeries={selectedSubSeries}
              />}
              <ReanimatedFlatList
                onScroll={scrollHandler}
                ref={animFlatlistRef}
                scrollEventThrottle={16.67}
                data={videoData}
                renderItem={renderItem}
                style={styles.VideoList}
                contentContainerStyle={[
                  { ...styles.ListContentContainer, paddingTop: initialPadding },
                  !isHeaderDecriptionVisible && isFilterPresent &&  { ...styles.ListPaddingTopOffeset, paddingTop: initialPadding },
                  !isHeaderDecriptionVisible && !isFilterPresent && { ...styles.ListPaddingTop, paddingTop: initialPadding }]}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={isHeaderDecriptionVisible && (
                  <CustomView style={[ styles.DescriptionTextContainer, !isFilterPresent && styles.Margin]}>
                    <CustomText style={styles.DescriptionStyle}>{selectedSubSeries?.description}</CustomText>
                  </CustomView>
                )}
                refreshControl={
                  <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    progressViewOffset={HEADER_HEIGHT + initialPadding}
                    tintColor={colors.palette.white}
                  />
                }
              />
            </CustomView>
      }
    </CustomView>
  )
}
