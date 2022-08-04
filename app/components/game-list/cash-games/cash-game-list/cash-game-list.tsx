import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'

import { AnimatedList } from '../../../animated-list/animated-list'
import { GenericErrorLottie } from '../../../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../../../load-progress/load-progress'
import { HowToPlayTile } from '../../../how-to-play-tile-view/how-to-play-tile-view'
import { Device, images, countOccurrences } from '@utils'
import { translate } from '@translate'

import { CashGameListItem } from '../cash-game-list-item/cash-game-list-item'
import { styles } from './cash-game-list.styles'
import { GAME_LIST_TYPE } from '@constants'
import { CashGameListItemFree } from '../cash-game-list-item-free/cash-game-list-item-free'
import { FlashGameListCompact } from '../../flash'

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
}

const FreeHowToPlayPoker = () => (
  <View style={styles.FreeHowToPlayPoker}>
    <HowToPlayTile />
  </View>
)

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isRefreshing, showEmptyFooter, flatListStyle, gameListType, openTablesConfigIds } = props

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

  return (
    <View style={styles.Container}>
      {
        (isLoading || isRefreshing) ? (
          <LoadProgress visible={true} />
        ) : (
        <AnimatedList
          isEmptyList={!list.length}
          shouldAnimate={!isLoading && !isRefreshing}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          contentContainerStyle={[styles.FlatList, flatListStyle]}
          data={list}
          bounces={true}
          overScrollMode={'always'}
          scrollPosition={null}
          scrollEnabled={!(isRefreshing || isLoading)}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noGamesAvailable`)}
              lottieSource={images['image_no_results']}
              isLottie={false}
              isImage={true}
            />
          }
          scrollEventThrottle={16}
          ListHeaderComponent={<FlashGameListCompact onPress={onItemPress} />}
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
        )
      }
    </View>
  )
}

export const CashGameList = memo(GameListComponent)
