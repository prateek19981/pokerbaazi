import React, { useCallback, useRef, useState, useEffect, memo, useMemo } from 'react'
import { CustomText, CustomView, PokerTvNetworkError, ReanimatedFlatList, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { styles } from './poker-tv-shorts-list.styles'
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, RefreshControl, ViewStyle } from 'react-native'
import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { HEADER_HEIGHT } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { PokerTvShortsListCard } from '../poker-tv-home/components'
import { PokerTvNoContent } from '../poker-tv-videos-list/components'
import * as Loader from '../poker-tv-home/components/loader/loader'
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import {
  HEIGHT_ANIMATION_OFFSET,
  POKER_TV_SERIES_CONTENT_TYPE,
  POKER_TV_SERIES_NAVIGATION_TYPE,
  TAB_HEIGHT_FILTER_SERIES_SCREENS,
  TAB_HEIGHT_SERIES_NAVIGATOR
} from '@constants'

interface PokerTvSeriesInterface {
  route: {
    params: {
      groupType: 'category'|'tag'|'player'
      groupId: number
      getSeriesData?: FunctionType
      seriesId?: number
      subSeriesId?: number
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
      FooterComponent?: React.FC
      setScrollY?: (n: number) => void
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
  scrollHandler?: ((event: NativeSyntheticEvent<NativeScrollEvent>) => void)
  initialPadding?: number
  scrollY?: SharedValue<number>
}
const ListFilterComponent: React.FC<{
  initialPadding: number
  scrollY: SharedValue<number>
  onFilterPress: (item) => void
  selectedSubSeries: { id: number; description: string }
  pokerTvSeriesShortsList: { shortsList?: {
    sectionId: number
    id: number
    title: string
    description: string
    filterTitle: string
  }[] }
}> = memo(({ selectedSubSeries, pokerTvSeriesShortsList, onFilterPress, initialPadding, scrollY }) => {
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
        filterData={pokerTvSeriesShortsList?.shortsList}
        onFilterPress={onFilterPress}
      />
    </Animated.View>
  )
})

export const PokerTvShortsList = observer((props: PokerTvSeriesInterface) => {
  const navigation = useNavigation()
  const defaultSharedValue = useSharedValue(0)
  const animFlatlistRef = useRef<Animated.FlatList<FlatList> | null>(null)

  const { showHeader = true, listStyle, scrollHandler, initialPadding = 0, scrollY = defaultSharedValue } = props
  const { getSeriesData, groupType, groupId, seriesId, subSeriesId, navigationType, FooterComponent } = props.route.params
  const store = useStores()
  const { pokerTvSeriesShortsList, setSeriesSelectedFilterId, clearPokerTvSeriesShortsList } = store.PokerTvStore
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)
  const isFromSeriesGroup = Boolean(scrollHandler)

  const [sliceCount, setSliceCount] = useState(4)
  const videoData = useMemo(() => (!FooterComponent)
    ? selectedSubSeries?.shorts
    : (selectedSubSeries?.shorts || []).slice(0, Math.min(sliceCount, selectedSubSeries?.shorts?.length || 0)),
  [FooterComponent, selectedSubSeries, sliceCount  ])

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
      await getSeriesData(seriesId,  store.PokerTvStore?.selectedTab, POKER_TV_SERIES_CONTENT_TYPE.SHORTS)
      // fix for initial data not set. fix this dependency on store in phase 2
      const initialSubSeries = store.PokerTvStore?.pokerTvSeriesShortsList?.shortsList?.[0]
      setSelectedSubSeries(initialSubSeries)
    }
    isInitialDataFetched.current = true
    setLoading(false)
  }

  const clearData = () => {
    if (navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES) {
      clearPokerTvSeriesShortsList()
    }
  }

  useEffect(() => {
    getInitialData()
    return () => {
      clearData()
    }
  }, [])

  useEffect(() => {
    if (pokerTvSeriesShortsList?.shortsList?.length) {
      // done to prevent the re-initialization of filter
      const selectedCachedFilter = pokerTvSeriesShortsList?.shortsList?.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selected = pokerTvSeriesShortsList?.shortsList?.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries( selectedCachedFilter || selected || pokerTvSeriesShortsList?.shortsList?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesShortsList])

  useEffect(() => {
    if (selectedSubSeries?.id) {
      setSeriesSelectedFilterId(selectedSubSeries?.id)
    }
  }, [selectedSubSeries])

  const INITIAL_POSITION_OFFSET = initialPadding - TAB_HEIGHT_SERIES_NAVIGATOR - TAB_HEIGHT_FILTER_SERIES_SCREENS + HEIGHT_ANIMATION_OFFSET // - HEIGHT_ANIMATION_OFFSET
  const initialScroll = (): void => {
    animFlatlistRef.current?.scrollToOffset({
      animated: false,
      offset: Math.min(scrollY.value, INITIAL_POSITION_OFFSET)
    }) // offset.
  }

  const onFilterPress = (item) => {
    setSelectedSubSeries(item)
    initialScroll()
  }

  const onPressShortsItem = useCallback(
    (item) => {
      navigation.navigate('PokerTvShorts', {
        shortsItem: item,
        groupType: groupType,
        groupId: groupId,
        subSeriesId: selectedSubSeries?.id,
        subSeriesName: selectedSubSeries?.title,
        seriesName: pokerTvSeriesShortsList?.title
      })
    },
    [selectedSubSeries]
  )

  const renderItem = useCallback(
    ({ item }) => <CustomView>
      <PokerTvShortsListCard key={item.id} shortsData={item} onPress={() => onPressShortsItem(item)} isFromNpsHome={false}/>
    </CustomView>
    ,
    [selectedSubSeries?.shorts, onPressShortsItem]
  )

  const onRefresh = async () => {
    setRefreshing(true)
    selectedSubSeriesRef.current = selectedSubSeries
    await getInitialData()
    // need to set the new value, but useEffect is taking care of this
    setRefreshing(false)
  }

  const isFilterPresent = !!selectedSubSeries?.shorts?.length && navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES
  const isHeaderDecriptionVisible = selectedSubSeries?.description && !isFromSeriesGroup
  const offsetOfEmptyStates =  POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES === navigationType
    ? 0
    : initialPadding < 150
      ? 100
      : -Math.min(scrollY.value, INITIAL_POSITION_OFFSET ) // working on series group

  // moving this in the no content ui is causing bugs.
  if ( isInitialDataFetched.current && !store.isLobbyConnected && !videoData?.length) {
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
      {isLoading
        ? (
          <CustomView style={[styles.FullScreenFlex, { marginTop: offsetOfEmptyStates } ]}>
            <Loader.ListingLoaderScreen isGroup={Boolean(scrollHandler)} />
          </CustomView>
        )
        : !videoData?.length
          ? ( <CustomView style={[styles.FullScreenFlex, { paddingTop: Math.max((initialPadding - scrollY.value), 0) }]}>
            <PokerTvNoContent/>
          </CustomView>
          )
          : <CustomView style={[styles.ListContainerTop, listStyle]}>
            {isFilterPresent && <ListFilterComponent
              onFilterPress={onFilterPress}
              pokerTvSeriesShortsList={pokerTvSeriesShortsList}
              selectedSubSeries={selectedSubSeries}
              initialPadding={initialPadding}
              scrollY={scrollY}
            />}
            <ReanimatedFlatList
              onScroll={scrollHandler}
              ref={animFlatlistRef}
              numColumns={2}
              ListHeaderComponent={ isHeaderDecriptionVisible &&
                <CustomView style={[ styles.DescriptionTextContainer, !isFilterPresent && {
                  marginTop: styles.Margin.marginTop + initialPadding }]}>
                  <CustomText style={styles.DescriptionStyle}>{selectedSubSeries?.description}</CustomText>
                </CustomView>
              }
              style={styles.FlatlistStyle}
              contentContainerStyle={[
                { ...styles.ListContentContainer, paddingTop: initialPadding },
                !isHeaderDecriptionVisible && !isFilterPresent && { paddingTop: initialPadding + styles.ListPaddingTop.paddingTop }
              ]}
              columnWrapperStyle={styles.ColumnWrapperStyle}
              data={videoData}
              renderItem={renderItem}
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  progressViewOffset={HEADER_HEIGHT}
                  tintColor={colors.palette.white}
                />
              }
            />
          </CustomView>
      }
    </CustomView>
  )
})
