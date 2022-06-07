import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'

import { AnimatedList, GenericErrorLottie, LoadProgress } from '@components'
import { Device, images, countOccurrences } from '@utils'
import { translate } from '@translate'

import { GameListItem } from '../game-list-item/game-list-item'
import { styles } from './game-list.styles'
import { GAME_LIST_TYPE } from '@constants'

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

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isRefreshing, showEmptyFooter, flatListStyle, gameListType, openTablesConfigIds } = props

  const renderListItem = useCallback(
    ({ item }) => {
      return <GameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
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
          ListHeaderComponentStyle={
            [
              styles.FlatListHeader,
              Device.isIOS ? { zIndex: -1 } : { elevation: 0 },
            ] as ViewStyle
          }
          ListFooterComponent={showEmptyFooter ? <View style={styles.FlatListFooter}/> : null}
        />
        )
      }
    </View>
  )
}

export const GameList = memo(GameListComponent)
