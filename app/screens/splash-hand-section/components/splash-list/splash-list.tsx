import React, { JSX, RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomShimmerPlaceholder, CustomView, LoadProgress } from '@components'
import { SPLASH_HAND_SECTION_TABS } from '@constants'
import { config } from '@config'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { SplashDistributionModalRef } from '../splash-distribution-modal'
import { SplashListItem } from '../splash-list-item'
import { SplashItemSize } from '../splash-list-item/splash-list-item.styles'
import { makeStyles } from './splash-list.styles'

interface SplashListComponentProps {
  splashModalRef: RefObject<SplashDistributionModalRef | null>
  tabKey: string
  onScrollListener: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
  tabFocused: boolean
}

const Loader = (): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  return config.ENABLE_SHIMMER_PLACEHOLDER
    ? <CustomShimmerPlaceholder
      count={7}
      style={styles.ShimmerPlaceholder}
      containerStyle={styles.ShimmerPlaceholderContainer}
      incrementalDelay={0}
      duration={1500}
    />
    : <LoadProgress visible={true} />
}

export const SplashList = observer((props: SplashListComponentProps) => {
  const { splashModalRef, tabKey, tabFocused, onScrollListener } = props
  const store = useStores()

  const { filterDetails } = store.SplashHandLeaderboardStore

  const list = tabKey === SPLASH_HAND_SECTION_TABS.splashWinners.tabKey ? store.SplashHandLeaderboardStore.globalSplashList : store.SplashHandLeaderboardStore.userSplashList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const fetchData = useCallback(async (isRefreshing = false) => {

    const loaderSetter = isRefreshing ? setRefreshing : setFetchingData
    loaderSetter(true)
    const fetchList = tabKey === SPLASH_HAND_SECTION_TABS.splashWinners.tabKey
      ? store.SplashHandLeaderboardStore.fetchGlobalSplashList
      : store.SplashHandLeaderboardStore.fetchUserSplashList
    await fetchList()
    loaderSetter(false)

  }, [store.SplashHandLeaderboardStore.fetchGlobalSplashList, store.SplashHandLeaderboardStore.fetchUserSplashList, tabKey])

  const onRefresh = useRef(() => {
    fetchData(true)
  }).current

  useEffect(() => {
    if (tabFocused) {
      fetchData(false)
    }
  }, [tabFocused, filterDetails.numberOfFilters])

  const renderItem = useRef(({ item, index }) => (
    <SplashListItem
      onPressShowDistributionModal={splashModalRef.current?.show}
      isGlobalList={tabKey === SPLASH_HAND_SECTION_TABS.splashWinners.tabKey}
      isBiggestSplash={tabKey === SPLASH_HAND_SECTION_TABS.splashWinners.tabKey && index === 0}
      handTime={item?.handTime}
      handId={item?.handId}
      miniGameTypeId={item?.miniGameTypeId}
      bigBlind={item?.bigBlind}
      smallBlind={item?.smallBlind}
      isMegaSplash={item?.isMegaSplash}
      totalSplashAmount={item?.totalSplashAmount}
      splashSharedAmount={item?.splashSharedAmount}
      splashSharedUsers={item?.splashSharedUsers}
      winners={item?.winners}
    />
  )).current

  return (
    <>
      {isFetchingData && !isRefreshing
        ? <Loader />
        : (
          <View style={styles.Container}>
            <CustomFlashList
              data={list}
              onScroll={onScrollListener}
              renderItem={renderItem}
              refreshControl={
                <RefreshControl
                  onRefresh={onRefresh}
                  refreshing={isRefreshing}
                  progressViewOffset={40}
                />
              }
              ListHeaderComponent={() => <CustomView style={styles.Header} />}
              estimatedItemSize={SplashItemSize}
              ListFooterComponent={() => <CustomView style={styles.Footer} />}
            />
          </View>
        )
      }
    </>
  )
})
