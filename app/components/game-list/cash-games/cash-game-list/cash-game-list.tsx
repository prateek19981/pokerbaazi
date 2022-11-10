import React, { memo, useCallback, useMemo } from 'react'
import { View } from 'react-native'

import { GenericErrorLottie } from '../../../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../../../load-progress/load-progress'
import { HowToPlayTile } from '../../../how-to-play-tile-view/how-to-play-tile-view'
import { countOccurrences, Device, images } from '@utils'
import { translate } from '@translate'

import { CashGameListItem } from '../cash-game-list-item/cash-game-list-item'
import { styles } from './cash-game-list.styles'
import { GAME_LIST_TYPE } from '@constants'
import { CashGameListItemFree } from '../cash-game-list-item-free/cash-game-list-item-free'
import { FlashGameListCompact } from '../../flash'
import { config } from '@config'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { TinyCarouselReanimated } from '../../../carousel-reanimated'
import { CustomFlashList } from '../../../custom-flash-list'
import { CARD_HEIGHT } from '../cash-game-list-item/cash-game-list-item.styles'

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list
  onRefresh
  onItemPress
  showEmptyFooter: boolean
  gameListType?: GAME_LIST_TYPE,
  keyExtractor?
  openTablesConfigIds?
  filterDetails?
  banners?: any
  activeLeaderboards?
}

const FreeHowToPlayPoker = () => (
  <View style={styles.FreeHowToPlayPoker}>
    <HowToPlayTile />
  </View>
)

const EmptyComponent = () => (
  <GenericErrorLottie
    detail={translate(`emptyStateMessages.noGamesAvailable`)}
    lottieSource={images['image_no_results']}
    isLottie={false}
    isImage={true}
  />
)

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isRefreshing, showEmptyFooter, gameListType, openTablesConfigIds, filterDetails, banners, activeLeaderboards } = props
  const renderListItem = useCallback(
    ({ item }) => {
      const isActiveLeaderBoard = typeof activeLeaderboards !== 'undefined' ? activeLeaderboards[`${item.gameId}_${item.bigBlind}`] : false
      item = {
        ...item,
        isActiveLeaderBoard
      }
      if (Device.isFull) {
        return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      } else {
        return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      }
    },
    [onItemPress, openTablesConfigIds.length, activeLeaderboards],
  )

  const HeaderComponent = useMemo(() => {
    return (
      <>
        {banners ? <TinyCarouselReanimated tournamentBanners={banners} from={GAME_LIST_TYPE.CASH_GAME} showHowToPlay={true} showLb={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null}
        <FlashGameListCompact onPress={onItemPress} filterDetails={filterDetails} gameListType={gameListType} />
      </>
    )
  }, [])

  const FooterComponent = useMemo(() => {
    return (
      Device.isFull
        ? showEmptyFooter ? <View style={styles.FlatListFooter}/> : null
        : <FreeHowToPlayPoker />
    )
  }, [])

  const LoadingView = () => {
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

  return (
    <View style={styles.Container}>
      {
        (isLoading && !isRefreshing)
          ? <LoadingView />
          : <CustomFlashList
              data={list}
              renderItem={renderListItem}
              isRefreshing={isRefreshing}
              onRefresh={onRefresh}
              bounces={true}
              ListEmptyComponent={EmptyComponent}
              ListHeaderComponent={HeaderComponent as any}
              ListFooterComponent={FooterComponent as any}
              scrollEventThrottle={16}
              contentContainerStyle={styles.FlatList}
              estimatedItemSize={CARD_HEIGHT}
            />
      }
    </View>
  )
}

export const CashGameList = memo(GameListComponent)
