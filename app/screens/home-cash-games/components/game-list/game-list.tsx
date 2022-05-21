import React, { memo, useCallback } from 'react'
import { FlatList, View } from 'react-native'

import { GenericErrorLottie, LoadProgress } from '@components'
import { images } from '@utils'
import { translate } from '@translate'

import { GameListItem } from '../game-list-item/game-list-item'
import { styles } from './game-list.styles'
import { GAME_LIST_TYPE } from '@constants'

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
  const { list = [], onItemPress, onRefresh, isPlaceholderVisible, isRefreshing, showEmptyFooter, flatListStyle, keyExtractor, gameListType } = props

  const renderListItem = useCallback(
    ({ item }) => {
      return <GameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} gameListType={gameListType}/>
    },
    [onItemPress],
  )

  return (
    <View style={styles.Container}>
      {
        isPlaceholderVisible ? (
          <LoadProgress visible={true} />
        ) : (
        <FlatList
          data={list}
          contentContainerStyle={[styles.FlatList, flatListStyle]}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          keyExtractor={keyExtractor}
          onRefresh={onRefresh}
          ListEmptyComponent={
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noGamesAvailable`)}
              lottieSource={images['image_no_results']}
              isLottie={false}
              isImage={true}
            />
          }
          ListFooterComponent={showEmptyFooter ? <View style={styles.FlatListFooter}/> : null}
        />
        )
      }
    </View>
  )
}

export const GameList = memo(GameListComponent)
