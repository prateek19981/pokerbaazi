import React, { useRef, useState, useEffect, memo } from 'react'
import { FlatList, ListRenderItem, RefreshControl } from 'react-native'
import { CustomText, CustomView, PokerTvNetworkError, ScreenHeader } from '@components'
import { StackActions, useNavigation } from '@react-navigation/native'
import { POKER_TV_SERIES_NAVIGATION_TYPE, HEADER_HEIGHT, SNACKBAR_STATUS, POKER_TV_TABS } from '@constants'
import { Logger } from '@services'
import { useStores } from '@models'
import { colors } from '@theme'

import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { PokerTvNoContent } from '../poker-tv-videos-list/components'
import { ListingLoaderScreen } from '../poker-tv-home/components/loader'
import { PokerTvError, PokerTvShortsListCard } from '../poker-tv-home/components'
import { styles } from './poker-tv-shorts-list.styles'
import { ListFilterComponentProps, PokerTvSeriesInterface, Short } from './poker-tv-shorts-list.props'
import { observer } from 'mobx-react-lite'

const ListFilterComponent: React.FC<ListFilterComponentProps> = memo(({ selectedSubSeries, pokerTvSeriesShortsList, onFilterPress }) => (
  <CustomView style={styles.DescriptionContainer}>
    <PokerTvFilterRow
      selectedSubSeriesId={selectedSubSeries?.id}
      filterData={pokerTvSeriesShortsList?.shortsList || []}
      onFilterPress={onFilterPress}
    />
  </CustomView>
))

export const PokerTvShortsList: React.FC<PokerTvSeriesInterface> = observer((props) => {
  const navigation = useNavigation()
  const {
    groupType,
    groupId,
    seriesId,
    subSeriesId,
    fromSeriesGroup,
    from,

    showHeader = true,
    navigationType
  } = props.route.params

  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const isApiFailed = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { setSeriesSelectedFilterId, setSelectedTab, selectedTab } = store.PokerTvStore

  const [pokerTvSeriesShortsList, setPokerTvSeriesShortsList] = useState({})
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)

  // computed properties
  const videoData = selectedSubSeries?.shorts || []
  const isNavigationSubseries = navigationType === POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES
  const isFilterPresent = !!selectedSubSeries?.shorts?.length && !isNavigationSubseries
  const isHeaderDecriptionVisible = selectedSubSeries?.description  && !fromSeriesGroup
  // player, tag, category, .. series/ subseries

  const getInitialData = async (): Promise<void> => {
    try {
      !isInitialDataFetched.current && setLoading(true)
      const payloadId = groupType === 'player' || groupType === 'tag'
        ? groupId
        : isNavigationSubseries
          ? subSeriesId
          : seriesId // category , series from sereies detail.

      const payloadType = groupType === 'player' || groupType === 'tag'
        ? groupType
        : isNavigationSubseries
          ? 'sub_series' // category , series from sereies detail.
          : 'series' // category , series from sereies detail.

      const response = await store.PokerTvStore?.fetchPokerTvSeriesDetailsV2(
        payloadId as number,
        from || selectedTab,
        store.AppStateStore.appLanguage,
        'shorts',
        payloadType,
        subSeriesId
      )

      const initialSubSeries = response?.shortsList?.[0]
      setPokerTvSeriesShortsList(response)
      setSelectedSubSeries(initialSubSeries)
      isInitialDataFetched.current = true
      isApiFailed.current = !response
      setLoading(false)

    } catch (e) {
      setLoading(false)
      Logger.log('[poker tv short list] error fetching short list data,', e)
    }
  }

  const onReload = async (): Promise<void> => {
    isApiFailed.current = false
    setLoading(true)
    await getInitialData()
  }

  const onRefresh = async (): Promise<void> => {
    setRefreshing(true)
    selectedSubSeriesRef.current = selectedSubSeries
    await getInitialData()
    // need to set the new value, but useEffect is taking care of this
    setRefreshing(false)
  }

  const onFilterPress = (item): void => {
    setSelectedSubSeries(item)
  }

  useEffect(() => {
    getInitialData()
  }, [])

  useEffect(() => {
    const shortsList = pokerTvSeriesShortsList?.shortsList || []
    if (shortsList?.length) {
      const selectedCachedFilter = shortsList.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selected = shortsList.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries( selectedCachedFilter || selected || shortsList?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesShortsList])

  useEffect(() => {
    if (selectedSubSeries?.id) {
      setSeriesSelectedFilterId(selectedSubSeries?.id)
    }
  }, [selectedSubSeries])

  useEffect(() => {
    if (from) {
      from === 'poker_tv' && selectedTab !== from && setSelectedTab(POKER_TV_TABS.pokerTv.name)
      from === 'learn' && selectedTab !== from && setSelectedTab(POKER_TV_TABS.learn.name)
    }
  }, [from])

  const renderItem: ListRenderItem<Short> = ({ item }) => {
    const onPressShortsItem = (): void => {
      if (store?.PokerTvStore?.hasInternet) {
        const params = {
          shortsItem: { id: item?.id },
          groupType,
          groupId,
          subSeriesId: selectedSubSeries?.id
        }
        const pushAction = StackActions.push('PokerTvShorts', params)
        navigation.dispatch(pushAction)
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorNetworkPlayingVideoRedirect'
        })
      }
    }
    return (
      <CustomView>
        <PokerTvShortsListCard key={item.id} shortsData={item} onPress={onPressShortsItem} isFromNpsHome={false}/>
      </CustomView>
    )
  }

  if (isApiFailed.current  && !videoData?.length) {
    return (
      !store?.PokerTvStore?.hasInternet
        ? <PokerTvNetworkError isFlex={!isNavigationSubseries} showHeader={isNavigationSubseries} onRetry={onReload} />
        : <PokerTvError showHeader={isNavigationSubseries} onPress={onReload}/>
    )
  }

  return (
    <CustomView style={styles.Container}>
      {showHeader && <ScreenHeader
        avatarImage={null}
        showUsername={false}
        title={selectedSubSeries?.title}
        containerStyle={styles.HeaderContainerStyle}
        isModal={false}
      />}
      {isLoading
        ? (
          <CustomView style={styles.FullScreenFlex}>
            <ListingLoaderScreen isGroup={fromSeriesGroup} />
          </CustomView>
        )
        : !videoData?.length
          ? (
            <CustomView style={styles.FullScreenFlex}>
              <PokerTvNoContent/>
            </CustomView>
          )
          : <CustomView style={styles.ListContainerTop}>
            {isFilterPresent && <ListFilterComponent
              onFilterPress={onFilterPress}
              pokerTvSeriesShortsList={pokerTvSeriesShortsList}
              selectedSubSeries={selectedSubSeries}
            />}
            <FlatList
              scrollEventThrottle={16.67}
              numColumns={2}
              data={videoData}
              renderItem={renderItem}
              style={styles.FlatlistStyle}
              contentContainerStyle={[
                styles.ListContentContainer,
                !isHeaderDecriptionVisible && !isFilterPresent && styles.ListPaddingTop
              ]}
              columnWrapperStyle={styles.ColumnWrapperStyle}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={ isHeaderDecriptionVisible &&
                <CustomView style={[ styles.DescriptionTextContainer, !isFilterPresent && styles.Margin ]}>
                  <CustomText style={styles.DescriptionStyle}>{selectedSubSeries?.description}</CustomText>
                </CustomView>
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
          </CustomView>
      }
    </CustomView>
  )
})
