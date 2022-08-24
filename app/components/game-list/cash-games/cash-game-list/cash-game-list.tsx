import React, { memo, useCallback, useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'

// import { AnimatedList } from '../../../animated-list/animated-list'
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
import { TinyCarousel } from '../../../tiny-carousel'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { FlashList } from '@shopify/flash-list'

const ITEM_HEIGHT = 108

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list
  onRefresh
  onItemPress
  showEmptyFooter: boolean
  flatListStyle?,
  gameListType?: GAME_LIST_TYPE,
  keyExtractor?
  openTablesConfigIds?
  filterDetails?
  banners: any
}

const FreeHowToPlayPoker = () => (
  <View style={styles.FreeHowToPlayPoker}>
    <HowToPlayTile />
  </View>
)

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isRefreshing, showEmptyFooter, flatListStyle, gameListType, openTablesConfigIds, filterDetails, banners } = props

  const [loaded, setLoaded] = useState(false)

  const renderListItem = useCallback(
    ({ item }) => {
      if (Device.isFull) {
        return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      } else {
        return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
      }
    },
    [onItemPress, openTablesConfigIds],
  )

  const headerComponent = () => {
    return (
      <>
        {banners ? <TinyCarousel tournamentBanners={banners} from={GAME_LIST_TYPE.CASH_GAME} showLbOrHowToPlay={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null}
        <FlashGameListCompact onPress={onItemPress} filterDetails={filterDetails} gameListType={gameListType} />
      </>
    )
  }

  return (
    <View style={styles.Container}>
      {loaded || <LoadProgress visible={true} containerStyle={{ ...StyleSheet.absoluteFillObject, zIndex: 100, backgroundColor: '#FFFFFF' }} />}
      <FlashList
        // isEmptyList={!list.length}
        // shouldAnimate={!isLoading && !isRefreshing}
        // itemHeight={ITEM_HEIGHT}
        estimatedItemSize={ITEM_HEIGHT}
        // layoutMargin={12}
        // contentContainerStyle={[styles.FlatList, flatListStyle]}
        data={list}
        bounces={true}
        overScrollMode={'always'}
        // scrollPosition={null}
        scrollEnabled={!(isRefreshing || isLoading)}
        renderItem={renderListItem}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onLoad={() => setLoaded(true)}
        // ListEmptyComponent={<LoadProgress visible={true} containerStyle={{ top: '200%' }} />}
        ListEmptyComponent={
          <GenericErrorLottie
            detail={translate(`emptyStateMessages.noGamesAvailable`)}
            lottieSource={images['image_no_results']}
            isLottie={false}
            isImage={true}
          />
        }
        scrollEventThrottle={16}
        ListHeaderComponent={list.length === 0 ? null : headerComponent()}
        // ListHeaderComponentStyle={
        //   [
        //     styles.FlatListHeader,
        //     Device.isIOS ? { zIndex: -1 } : { elevation: 0 },
        //   ] as ViewStyle
        // }
        ListFooterComponent={
          Device.isFull
            ? showEmptyFooter ? <View style={styles.FlatListFooter}/> : null
            : <FreeHowToPlayPoker />
        }
      />
    </View>
  )
}

export const CashGameList = memo(GameListComponent)
