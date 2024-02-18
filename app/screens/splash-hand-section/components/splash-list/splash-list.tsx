import React, { FunctionComponent, useEffect, useRef, RefObject } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { CustomFlashList, CustomShimmerPlaceholder, CustomView, GenericErrorLottie, LoadProgress } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { SplashListItem } from '../splash-list-item/splash-list-item'
import { makeStyles } from './splash-list.styles'
import { observer } from 'mobx-react-lite'
import { config } from '@config'
import { images } from '@utils'
import { translate } from '@translate'
import { SplashDistributionModalRef } from '../splash-distribution-modal/splash-distribution-modal'
import { FILTERS_CONTAINER_HEIGHT } from '../../splash-hand-section.styles'

export type SplashListTabType = 'SplashWinners' | 'MyWinnings' | 'FAQs'
interface SplashListComponentProps {
  splashModalRef: RefObject<SplashDistributionModalRef>
  tabType: SplashListTabType
  onScrollListener: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
  tabFocused: boolean
}

const SplashItemSize = 127

export const SplashList: FunctionComponent<SplashListComponentProps> = observer((props) => {
  const { splashModalRef, tabType, tabFocused, onScrollListener } = props
  const store = useStores()

  const { isGlobalSplashListError, isGlobalSplashListFetching, isUserSplashListError, isUserSplashListFetching, globalSplashList, userSplashList, filterDetails, fetchGlobalSplashList, fetchUserSplashList } = store.SplashHandLeaderboardStore

  const isFetching = tabType === 'SplashWinners' ? isGlobalSplashListFetching : isUserSplashListFetching
  const isFailed = tabType === 'SplashWinners' ? isGlobalSplashListError : isUserSplashListError
  const list = tabType === 'SplashWinners' ? globalSplashList : userSplashList

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const Loader = () => (
    config.ENABLE_SHIMMER_PLACEHOLDER
      ? <CustomShimmerPlaceholder
        count={7}
        style={styles.ShimmerPlaceholder}
        containerStyle={styles.ShimmerPlaceholderContainer}
        incrementalDelay={0}
        duration={1500}
      />
      : <LoadProgress visible={true} />
  )

  useEffect(() => {
    if (tabFocused) {
      if (tabType === 'SplashWinners') {
        fetchGlobalSplashList()
      } else if (tabType === 'MyWinnings') {
        fetchUserSplashList()
      }
    }
  }, [tabFocused, filterDetails.numberOfFilters])

  const renderItem = useRef(({ item, index }) => {
    return (
      <SplashListItem
        onPressShowDistributionModal={splashModalRef.current?.show || (() => {})}
        isGlobalList={tabType === 'SplashWinners'}
        isBiggestSplash={tabType === 'SplashWinners' && index === 0}
        handTime={item?.handTime}
        handId={item?.handId}
        miniGameTypeId={item?.miniGameTypeId}
        bigBlind={item?.bigBlind}
        smallBlind={item?.smallBlind}
        isMegaSplash={item?.isMegaSplash}
        totalSplashAmount={item?.totalSplashAmount}
        winners={item?.winners}
      />
    )
  }).current

  return (
    <>
      {isFetching ? (
        <Loader />
      ) : isFailed ? (
        <GenericErrorLottie
          detail={translate(`emptyStateMessages.noDataFound`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      ) : (
        <View style={styles.Container}>
          <CustomFlashList
            data={list}
            onScroll={onScrollListener}
            renderItem={renderItem}
            ListHeaderComponent={() => <CustomView style={{ height: FILTERS_CONTAINER_HEIGHT }} />}
            estimatedItemSize={SplashItemSize}
          />
        </View>
      )}
    </>
  )
})
