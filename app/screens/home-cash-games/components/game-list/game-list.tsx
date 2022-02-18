import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'

import { AnimatedList, GenericErrorLottie, LoadProgress } from '@components'
import { Device, images } from '@utils'
import { translate } from '@translate'

import { GameListItem } from '../game-list-item/game-list-item'
import { styles } from './game-list.styles'
import { GAME_LIST_TYPE } from '@constants'

const ITEM_HEIGHT = 108
const numberOfPlaceholders = 8

const placeholderData = new Array(numberOfPlaceholders)
  .fill({ isPlaceholder: true })
  .map((el, index) => ({ id: `${index}`, ...el }))

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  isPlaceholderVisible: boolean
  list
  onRefresh
  onItemPress
  showEmptyFooter: boolean
  flatListStyle?,
  gameListType?: GAME_LIST_TYPE,
  keyExtractor?
}

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isPlaceholderVisible, isRefreshing, showEmptyFooter, flatListStyle, keyExtractor, gameListType } = props

  const renderListItem = useCallback(
    ({ item }) => {
      return <GameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType}/>
    },
    [onItemPress],
  )

  return (
    <View style={styles.Container}>
      {isPlaceholderVisible ? (
        <LoadProgress visible={true} />
      ) : (
        <AnimatedList
          isEmptyList={!list.length}
          shouldAnimate={!isLoading && !isRefreshing}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          contentContainerStyle={[styles.FlatList, flatListStyle]}
          data={isLoading && !isRefreshing ? placeholderData : list}
          bounces={true}
          overScrollMode={'always'}
          scrollPosition={null}
          scrollEnabled={!(isRefreshing || isLoading)}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          keyExtractor={keyExtractor}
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
          ListFooterComponent={showEmptyFooter ? <View /> : null}
          ListFooterComponentStyle={styles.FlatListFooter}
        />
      )}
    </View>
  )
}

export const GameList = memo(GameListComponent)
