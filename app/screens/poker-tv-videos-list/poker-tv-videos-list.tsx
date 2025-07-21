import React, { memo, useEffect, useRef, useState } from 'react'
import { FlatList, ListRenderItem, RefreshControl } from 'react-native'
import { CustomText, CustomView, PokerTvNetworkError, ScreenHeader } from '@components'
import { useNavigation, StackActions } from '@react-navigation/native'
import { HEADER_HEIGHT, CARD_LAYOUT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS, POKER_TV_TABS } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { styles } from './poker-tv-videos-list.styles'
import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { PokerTvNoContent } from './components'
import  { ListingLoaderScreen } from '../poker-tv-home/components/loader'
import { PokerTvError, PokerTvVideoListCard, PokerTvVideoListExpandedCard } from '../poker-tv-home/components'
import { ListFilterComponentProps, PokerTvSeriesInterface, Video } from './poker-tv-video-list.props'
import { observer } from 'mobx-react-lite'

const ListFilterComponent: React.FC<ListFilterComponentProps> = memo(({ selectedSubSeries, pokerTvSeriesVideosList, onFilterPress }) =>  (
  <CustomView style={styles.DescriptionContainer}>
    <PokerTvFilterRow
      selectedSubSeriesId={selectedSubSeries?.id}
      filterData={pokerTvSeriesVideosList?.videosList || []}
      onFilterPress={onFilterPress}
    />
  </CustomView>
))

export const PokerTvVideosList: React.FC<PokerTvSeriesInterface> = observer((props) => {
  const navigation = useNavigation()
  const {
    groupType,
    groupId,
    seriesId,
    subSeriesId,
    fromSeriesGroup,
    cardLayout = CARD_LAYOUT_TYPE.EXPANDED_THUMBNAIL,
    from,

    showHeader = true,
    navigationType,
    isNps
  } = props.route.params

  const store = useStores()
  const isInitialDataFetched = useRef(false)
  const isApiFailed = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { setSeriesSelectedFilterId, setSelectedTab, selectedTab } = store.PokerTvStore

  const [pokerTvSeriesVideosList, setPokerTvSeriesVideosList] = useState({})
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)

  // computed properties
  const videoData = selectedSubSeries?.videos || []
  const isNavigationSubseries = navigationType === POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES
  const isFilterPresent = !!selectedSubSeries?.videos?.length && !isNavigationSubseries
  const isHeaderDecriptionVisible = selectedSubSeries?.description && !fromSeriesGroup
  const Card = (cardLayout === CARD_LAYOUT_TYPE.TINY_THUMBNAIL || fromSeriesGroup) ?  PokerTvVideoListCard : PokerTvVideoListExpandedCard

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
        'videos',
        payloadType,
        subSeriesId
      )

      const initialSubSeries = response?.videosList?.[0]
      setPokerTvSeriesVideosList(response)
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
    setRefreshing(true)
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
    const videoList = pokerTvSeriesVideosList?.videosList || []
    if (videoList?.length) {
      const selectedCachedFilter = videoList?.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selected = videoList?.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries( selectedCachedFilter || selected || videoList?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesVideosList])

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

  const renderItem: ListRenderItem<Video>  = ({ item }) => {
    const handleOverlayPress = (): void => {
      if (store?.PokerTvStore?.hasInternet) {
        const params = {
          video: item,
          subSeriesId: selectedSubSeries?.id,
          groupType,
          groupId,
          isFromNps: isNps
        }
        isNps && trackEventCleverTap(TRACK_EVENTS.NPS_PLAYER_STORIES_VIDEO_CLICKED, store.AuthStore, {
          video_name: item?.title,
          video_category: selectedSubSeries?.title,
          video_length: item?.videoDuration
        })
        const pushAction = StackActions.push('PokerTvVideoDetails', params)
        navigation.dispatch(pushAction)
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

  if (isApiFailed.current) {
    return (
      !store?.PokerTvStore?.hasInternet
        ? <PokerTvNetworkError isFlex={!isNavigationSubseries} showHeader={isNavigationSubseries} onRetry={onReload} />
        : <PokerTvError showHeader={isNavigationSubseries} onRetry={onReload}/>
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
      />
      }
      {
        isLoading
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
            : <CustomView style={styles.ListContainer}>
              {isFilterPresent && <ListFilterComponent
                onFilterPress={onFilterPress}
                pokerTvSeriesVideosList={pokerTvSeriesVideosList}
                selectedSubSeries={selectedSubSeries}
              />}
              <FlatList
                scrollEventThrottle={16.67}
                data={videoData}
                renderItem={renderItem}
                style={styles.VideoList}
                contentContainerStyle={[
                  styles.ListContentContainer,
                  !isHeaderDecriptionVisible && isFilterPresent && styles.ListPaddingTopOffeset,
                  !isHeaderDecriptionVisible && !isFilterPresent && styles.ListPaddingTop
                ]}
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
