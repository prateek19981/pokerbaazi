import { getImage } from '@assets'

import {
  CustomFastText,
  CustomPlotlineWidget,
  CustomPressable,
  CustomShimmerPlaceholder,
  LoadProgress,
  ReactNativeModal,
  ReanimatedFlatList,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow
} from '@components'
import { config } from '@config'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, RefreshControl, View, ViewStyle } from 'react-native'
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'

import { ARROW_SIZE, IMAGE_RATIO, makeStyles, TOOLTIP_HEIGHT, TOOLTIP_WIDTH } from '../lobby-winners/lobby-winners.styles'
import { LobbyWinnerCard } from './lobby-winner-card/lobby-winner-card'
import { PoyLeaderboardTile } from './components/poy-leaderboard-tile'

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -14

export const LobbyWinners: FC = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { winnersList, totalRecords } = store.WinnersStore

  const { fetchPoyLeaderboardUserLists } = store.PoyLeaderboardStore

  const [refreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const [isFetching, setIsFetching] = useState(true)

  const [isDealToolTipVisible, setDealToolTipVisible] = useState(false)
  const [dealToolTipPosition, setDealToolTipPosition] = useState({ top: 0, left: 0 })

  const scrollY = useSharedValue(0, true)
  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const fetchPoyList = async (): Promise<void> => {
    setIsFetching(true)
    await fetchPoyLeaderboardUserLists()
    setIsFetching(false)
  }
  useEffect(() => {
    fetchPoyList()
  }, [])

  const showDealToolTip = useRef((pageY: number, pageX: number, height: number) => {
    let left = pageX
    if (pageX + TOOLTIP_WIDTH > Device.screenWidth) {
      left = Device.screenWidth - TOOLTIP_WIDTH
    }
    setDealToolTipPosition({
      top: pageY + TOOLTIP_ADJ + height,
      left
    })
    setDealToolTipVisible(true)
  }).current

  const hideDealToolTip = useRef(() => {
    setDealToolTipVisible(false)
  }).current

  const tooltipContentStyle = useMemo(
    () =>
      ({
        height: TOOLTIP_HEIGHT,
        width: TOOLTIP_WIDTH,
        left: -20
      }) as ViewStyle,
    []
  )

  const BuyInBreakup: FC | null = () =>
    isDealToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideDealToolTip}
          animationOutTiming={0}
          animationInTiming={300}
          animationIn={'fadeIn'}
          backdropColor={colors.palette.transparent}
          useNativeDriver={true}
        >
          <CustomPressable
            animated={false}
            useRn={false}
            style={[
              styles.ToolTipContainer,
              {
                top: dealToolTipPosition.top - ARROW_SIZE / 2,
                left: dealToolTipPosition.left - ARROW_SIZE
              }
            ]}
            onPress={hideDealToolTip}
          >
            <View style={styles.ToolTipArrow} />
            <View style={[styles.ToolTipContentContainer, tooltipContentStyle]}>
              <View style={styles.ToolTipContent}>
                <CustomFastText style={styles.ToolTipText}>
                  A deal was successfully made between the players on the final table
                </CustomFastText>
              </View>
            </View>
          </CustomPressable>
        </ReactNativeModal>
      )
      : null

  const fetchWinnersList = useRef(async (isRefreshing = false, isLoadingMoreLocal = false) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMoreLocal ? setLoadingMore : setLoading
    setLoader(true)
    await store.WinnersStore.fetchWinners(isLoadingMoreLocal)
    setLoader(false)
  }).current

  const onRefresh = useRef(() => {
    fetchWinnersList(true, false)
  }).current

  const onEndReached = useCallback(() => {
    if (isLoading || refreshing || isLoadingMore || totalRecords <= winnersList.length) return

    fetchWinnersList(true, true)
  }, [isLoading, refreshing, isLoadingMore, winnersList, totalRecords])

  useEffect(() => {
    fetchWinnersList(false, false)
  }, [])

  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.CardViewParentContainer}>
        <LobbyWinnerCard item={item} showBuyInToolTip={showDealToolTip} />
      </View>
    ),
    [isDark]
  )

  const ListFooterComponent = useCallback(
    () => <View style={styles.FooterContainer}>{isLoadingMore ? <ActivityIndicator size="large" /> : null}</View>,
    [isLoadingMore, isDark]
  )

  const LoadingView: FC = () =>
    config.ENABLE_SHIMMER_PLACEHOLDER
      ? (
        <View>
          <View style={styles.ShimmerPlaceholderContainer}>
            <CustomShimmerPlaceholder count={1} style={styles.ShimmerPlaceholder} />
          </View>
          <View style={styles.ShimmerPlaceholderContainer}>
            <CustomShimmerPlaceholder count={1} style={styles.ShimmerPlaceholder} />
          </View>
          <View style={styles.ShimmerPlaceholderContainer}>
            <CustomShimmerPlaceholder count={1} style={styles.ShimmerPlaceholder} />
          </View>
        </View>
      )
      : (
        <LoadProgress visible={true} />
      )

  const ListHeaderComponent: FC = () => (
    <>
      <ScreenHeaderScrollableImage
        scrollY={scrollY}
        imageSource={getImage('game_career_winners_banner')}
        imageRatio={IMAGE_RATIO}
        imageContainerStyle={styles.HeaderImageContainer}
      />
      <CustomPlotlineWidget testID={'Winners1'} />
      {!isFetching ? <PoyLeaderboardTile /> : null}
      <CustomPlotlineWidget testID={'Winners2'} />
      <CustomFastText style={styles.HeadingText}>Recent Big Tournament Winners</CustomFastText>
    </>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} />
      <ReanimatedFlatList
        data={winnersList}
        renderItem={renderItem}
        keyExtractor={(item) => `${item.tournamentName}-${String(item.date)}`}
        ListFooterComponent={ListFooterComponent}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        onScroll={onScrollListener}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        horizontal={false}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={LoadingView}
        refreshControl={
          <RefreshControl
            style={styles.RefreshControlStyle}
            refreshing={refreshing}
            tintColor={colors.palette.white}
            onRefresh={onRefresh}
            progressViewOffset={HEADER_HEIGHT}
          />
        }
      />
      <ScreenHeaderScrollable
        scrollY={scrollY}
        title={'Winners'}
        fadeTitleOnScroll={true}
        barStyle={isDark ? 'light-content' : 'dark-content'}
        scrollableHeaderBackgroundStyle={styles.ScrollableHeaderBackground}
      />
      <BuyInBreakup />
    </View>
  )
})
