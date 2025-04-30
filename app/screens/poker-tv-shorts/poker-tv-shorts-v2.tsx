import { FlatList, View } from 'react-native'
import React, { useCallback, useRef, useState, FC, useEffect } from 'react'

import { useStores } from '@models'
import { styles } from './poker-tv-shorts.styles'
import { getItemLayout, keyExtractor } from './poker-tv-shorts.utils'
import { PokerTvShortsProps, Shorts } from './poker-tv-shorts.props'
import { ShortsPlayer } from './components/shorts-player/shorts-player'
import { observer } from 'mobx-react-lite'
import { LoaderShortDetails, PokerTvError } from '../poker-tv-home/components'
import { PokerTvNetworkError } from '@components'
import { Logger } from '@services'
import { translate } from '@translate'

export const PokerTvShorts: FC<PokerTvShortsProps> = observer(({ route: { params } }) => {
  const {
    subSeriesId = 0,
    groupId,
    groupType,
    shortsItem: {
      id: shortId
    },
    selectedTabSection = '',
    isFromNps = false
  } = params

  const { PokerTvStore, AppStateStore } = useStores()
  const { selectedTab, fetchShortsDetails, hasInternet } = PokerTvStore
  const selectedTabToUse =  selectedTabSection || selectedTab

  const FlatlistRef = useRef<FlatList|null>(null)
  const lastPage = useRef(false)
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 }).current

  const [mute, setMute] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState(true)
  const [viewableItem, setViewableItem] = useState<string>('')
  const [networkError, setNetworkError] = useState<boolean>(false)
  const [shortsList, setShortsList] = useState<Array<Shorts>>([])
  const [errorDetails, setErrorDetails] = useState(false)

  const handleFetchMoreShorts = async (): Promise<void> => {
    if (!lastPage.current) {
      const lastShortsItem = shortsList?.length - 1
      const moreShorts = await fetchShortsDetails({
        shortId: shortsList?.[lastShortsItem]?.id,
        subSeriesId,
        groupId,
        groupType,
        section: selectedTabToUse,
        lang: AppStateStore.appLanguage
      })
      if (moreShorts && moreShorts.next) {
        setShortsList((prevShorts) => [...prevShorts, ...moreShorts.next])
      }
      if (moreShorts?.isLastPage) {
        lastPage.current = true
      }
    }
  }

  const onViewRef = useRef((viewableItems) => {
    if (viewableItems?.viewableItems?.length > 0) {
      setViewableItem(viewableItems.viewableItems[0].item?.id || 0)
    }
  }).current

  const handleError = (): void => {
    setErrorDetails(true)
    Logger.log(`Error in Youtube player in shorts internet: ${JSON.stringify({ hasInternet, errorDetails })}`)
  }

  const fetchShortsInitialData = async (): Promise<void> => {
    try {
      setIsLoading(true)
      const response = await fetchShortsDetails({
        shortId,
        subSeriesId,
        groupId,
        groupType,
        section: selectedTabToUse,
        lang: AppStateStore.appLanguage
      })

      if (!response?.short?.id) {
        setErrorDetails(true)
        setIsLoading(false)
        return
      }

      setErrorDetails(false)
      const initialShortsArray: Shorts[] = []
      if (response?.short) {
        initialShortsArray.push(response?.short)
      }
      if (response?.next && Array.isArray(response?.next)) {
        initialShortsArray.push(...response.next)
      }
      setShortsList(initialShortsArray)
      setIsLoading(false)
    } catch (e) {
      setErrorDetails(true)
      setIsLoading(false)
      Logger.log(`error in fetching initial data of shorts ${JSON.stringify(e)}`)
    }
  }

  useEffect(() => {
    fetchShortsInitialData()
  }, [shortId])

  const renderItem = useCallback(
    ({ item, index }) => {
      const isCurrentlyVisible = viewableItem === item?.id
      return (
        <ShortsPlayer
          mute={mute}
          item={item}
          index={index}
          subSeriesName={item?.shortGroupName}
          mappedSubSeriesName={item?.mappedSeriesName?.join?.(',') || ''}
          subSeriesId={subSeriesId}
          totalItems={shortsList?.length}
          isCurrentlyVisible={isCurrentlyVisible}
          setMute={setMute}
          onError={handleError}
          ref={FlatlistRef}
          mappedSeriesName={item?.mappedSubSeriesName?.join?.(',') || ''}
          isFromNps={isFromNps}
          selectedTab={selectedTabToUse}
          groupId={groupId}
          groupType={groupType}
        />
      )
    },
    [groupId, shortsList, mute, viewableItem, selectedTabToUse, groupType]
  )

  return (
    <View style={styles.Background}>
      {
        isLoading
          ? <LoaderShortDetails/>
          : errorDetails
            ? hasInternet
              ? <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={fetchShortsInitialData} showHeader={true} />
              : <PokerTvNetworkError onRetry={fetchShortsInitialData} />
            : <>
              <View style={styles.SafeView} />
              {
                <FlatList
                  bounces={false}
                  data={shortsList}
                  ref={FlatlistRef}
                  pagingEnabled={true}
                  removeClippedSubviews
                  initialNumToRender={3}
                  renderItem={renderItem}
                  maxToRenderPerBatch={3}
                  disableIntervalMomentum
                  snapToAlignment="start"
                  decelerationRate="normal"
                  onEndReachedThreshold={0.5}
                  keyExtractor={keyExtractor}
                  style={styles.FlatlistHeight}
                  getItemLayout={getItemLayout}
                  showsVerticalScrollIndicator={false}
                  onEndReached={handleFetchMoreShorts}
                  viewabilityConfig={viewConfigRef}
                  onViewableItemsChanged={onViewRef}
                  // extraData={[shortsItem]}
                />
              }
            </>
      }

      <View style={styles.BottomSafeView} />
    </View>
  )
})
