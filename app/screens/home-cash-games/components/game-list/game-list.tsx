import React, { memo, useCallback, useState } from 'react'
import { Text, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './game-list.styles'
import { AnimatedList, GenericErrorLottie, LoadProgress } from '@components'
import { GameListItem } from '../game-list-item/game-list-item'
import { HomeCashGamesItemInterface } from '../game-list-item/game-list-item.props'

import { Device, images } from '@utils'
import { CashGamesGroupList } from '../../../../models/home-cash-games/home-cash-games-list'
import { translate } from '../../../../i18n'

const width = Device.screenWidth
const ITEM_HEIGHT = 108
const numberOfPlaceholders = 8

// const placeholdersData = new Array(numberOfPlaceholders).fill(0).reduce((result, item, index) => {
//   const offset = index * ITEM_HEIGHT
//   result.push(
//     { height: 23, width: 80, top: offset - 4, left: 10 },
//     { height: 16, width: 80, top: offset + 38, left: 16 },
//     { height: 16, width: 80, top: offset + 38, left: width / 2 - 20 - 16 },
//     { height: 16, width: 80, top: offset + 38, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
//     { height: 13, width: 60, top: offset + 62, left: 16 },
//     { height: 13, width: 60, top: offset + 62, left: width / 2 - 20 - 16 },
//     { height: 13, width: 60, top: offset + 62, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
//   )
//   return result
// }, [])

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
  flatlistStyle?
}

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, isPlaceholderVisible, isRefreshing, showEmptyFooter, flatlistStyle } = props
  const navigation = useNavigation()

  const [isShimmerFinished, setShimmerFinished] = useState(true)

  const renderListItem = useCallback(
    ({ item }) => {
      return <GameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} />
    },
    [onItemPress],
  )

  return (
    <View style={styles.Container}>
      {isPlaceholderVisible ? (
        <LoadProgress visible={true} />
      ) : (
        <AnimatedList
          isEmptyList={!list.length && isShimmerFinished}
          shouldAnimate={!isLoading && !isRefreshing && isShimmerFinished}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          contentContainerStyle={[styles.FlatList, flatlistStyle]}
          data={isLoading && !isRefreshing ? placeholderData : list}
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
              Device.isIOS ? { zIndex: !isShimmerFinished ? 1 : -1 } : { elevation: !isShimmerFinished ? 1 : 0 },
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
