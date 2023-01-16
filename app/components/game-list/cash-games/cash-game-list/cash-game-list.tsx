import React, { memo, useCallback, useMemo } from 'react'
import { FlatList, View } from 'react-native'

import { GenericErrorLottie } from '../../../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../../../load-progress/load-progress'
import { HowToPlayTile } from '../../../how-to-play-tile-view/how-to-play-tile-view'
import { countOccurrences, Device, images } from '@utils'
import { translate } from '@translate'

import { CashGameListItem } from '../cash-game-list-item/cash-game-list-item'
import { styles } from './cash-game-list.styles'
import { GAME_LIST_TYPE, LOBBY_ID } from '@constants'
import { CashGameListItemFree } from '../cash-game-list-item-free/cash-game-list-item-free'
import { FlashGameListCompact, FlashGameListItem } from '../../flash'
import { config } from '@config'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { TinyCarouselReanimated } from '../../../carousel-reanimated'
import { AofGameListItem } from '../../all-in-or-fold'
import { CashGameListCompact } from '../cash-game-list-compact/cash-game-list-compact'

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list
  onRefresh
  onItemPress
  onLongPress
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

const FooterComponent = () => (
  Device.isFull ? null : <FreeHowToPlayPoker />
)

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

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, onLongPress, isRefreshing, gameListType, openTablesConfigIds, filterDetails, banners, activeLeaderboards } = props

  const renderItem = useCallback(({ item, index }) => {

    const isActiveLeaderBoard = typeof activeLeaderboards !== 'undefined' ? activeLeaderboards[`${item.gameId}_${item.bigBlind}`] : false
    item = {
      ...item,
      isActiveLeaderBoard
    }
    if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      return <AofGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      return <FlashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
    if (Device.isFull) {
      return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    } else {
      return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
  }, [onItemPress, activeLeaderboards, openTablesConfigIds.length])

  const HeaderComponent = useMemo(() => {
    return (
      <>
        {banners ? <TinyCarouselReanimated tournamentBanners={banners} from={GAME_LIST_TYPE.CASH_GAME} showHowToPlay={true} showLb={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null}
        <FlashGameListCompact onPress={onItemPress} filterDetails={filterDetails} gameListType={gameListType} />
        <CashGameListCompact onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} />
      </>
    )
  }, [])

  const keyExtractor = (item, i) => `cash-item-${i}-${item.id}`

  return (
    <>
      {
        (isLoading && !isRefreshing)
          ? <Loader />
          : <FlatList
              data={list}
              initialNumToRender={10}
              windowSize={2}
              maxToRenderPerBatch={10}
              renderItem={renderItem}
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              keyExtractor={keyExtractor}
              ListEmptyComponent={EmptyComponent}
              ListHeaderComponent={HeaderComponent as any}
              ListFooterComponent={<FooterComponent/> as any}
              scrollEventThrottle={16}
              contentContainerStyle={styles.FlatList}
              showsVerticalScrollIndicator={false}
            />
      }
    </>
  )
}

export const CashGameList = memo(GameListComponent)
