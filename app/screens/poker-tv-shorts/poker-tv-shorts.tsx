import { FlatList, View } from 'react-native'
import React, { useCallback, useRef, useState, FC, useEffect } from 'react'

import { useStores } from '@models'
import { styles } from './poker-tv-shorts.styles'
import { getItemLayout, keyExtractor } from './poker-tv-shorts.utils'
import { PokerTvShortsProps, Shorts } from './poker-tv-shorts.props'
import { ShortsPlayer } from './components/shorts-player/shorts-player'
import { NetworkError } from './components/network-error/network-error'

export const PokerTvShorts: FC<PokerTvShortsProps> = ({ route: { params } }) => {
  const { subSeriesId, subSeriesName, seriesName, shortsItem, isFromNps, groupType, groupId } = params
  const { PokerTvStore, isLobbyConnected } = useStores()

  const FlatlistRef = useRef<any>(null)
  const lastPage = useRef(false)
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 }).current

  const [mute, setMute] = useState<boolean>(false)
  const [viewableItem, setViewableItem] = useState<string>('')
  const [networkError, setNetworkError] = useState<boolean>(false)
  const [shortsList, setShortsList] = useState<Array<Shorts>>([shortsItem])

  const handleFetchMoreShorts = async () => {
    if (!lastPage.current) {
      const lastShortsItem = shortsList?.length - 1
      const moreShorts = await PokerTvStore?.fetchShorts({
        id: shortsList?.[lastShortsItem]?.id,
        subSeriesId,
        lang: 'en',
        groupType,
        groupId
      })
      if (moreShorts && moreShorts.next) {
        setShortsList((prevShorts) => [...prevShorts, ...moreShorts.next])
      }
      if (moreShorts?.isLastPage) {
        lastPage.current = true
      }
    }
  }

  // Viewable configuration
  const onViewRef = useRef((viewableItems) => {
    if (viewableItems?.viewableItems?.length > 0) {
      setViewableItem(viewableItems.viewableItems[0].item?.id || 0)
    }
  }).current

  const handleError = () => {
    if (!isLobbyConnected) {
      setNetworkError(true)
    }
  }

  useEffect(() => {
    setShortsList([shortsItem])
  }, [shortsItem])

  const renderItem = useCallback(
    ({ item, index }) => {
      const isCurrentlyVisible = viewableItem === item?.id
      return (
        <ShortsPlayer
          mute={mute}
          item={item}
          index={index}
          subSeriesName={subSeriesName}
          subSeriesId={subSeriesId}
          totalItems={shortsList?.length}
          isCurrentlyVisible={isCurrentlyVisible}
          setMute={setMute}
          onError={handleError}
          ref={FlatlistRef}
          seriesName={seriesName}
          isFromNps={isFromNps}
        />
      )
    },
    [shortsList, mute, viewableItem]
  )

  return (
    <View style={styles.Background}>
      <View style={styles.SafeView} />
      {networkError
        ? (
          <NetworkError />
        )
        : (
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
            extraData={[shortsItem]}
          />
        )}
      <View style={styles.BottomSafeView} />
    </View>
  )
}
