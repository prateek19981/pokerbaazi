import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './list.styles'
import { ListItem } from '../list-item/list-item'
import { HomeCashGamesItemInterface } from '../list-item/list-item.props'
import { AnimatedList, LoadProgress } from '@components'
// import { Placeholder } from '../../../../components/placeholder/placeholder'
import { Device } from '@utils'
import { CashGamesGroupList } from '../../../../models/home-cash-games/home-cash-games-list'
import { observer } from 'mobx-react-lite'

const width = Device.screenWidth
const ITEM_HEIGHT = 108
const numberOfPlaceholders = 8

const placeholdersData = new Array(numberOfPlaceholders).fill(0).reduce((result, item, index) => {
  const offset = index * ITEM_HEIGHT
  result.push(
    { height: 23, width: 80, top: offset - 4, left: 10 },
    { height: 16, width: 80, top: offset + 38, left: 16 },
    { height: 16, width: 80, top: offset + 38, left: width / 2 - 20 - 16 },
    { height: 16, width: 80, top: offset + 38, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
    { height: 13, width: 60, top: offset + 62, left: 16 },
    { height: 13, width: 60, top: offset + 62, left: width / 2 - 20 - 16 },
    { height: 13, width: 60, top: offset + 62, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
  )
  return result
}, [])

const placeholderData = new Array(numberOfPlaceholders)
  .fill({ isPlaceholder: true })
  .map((el, index) => ({ id: `${index}`, ...el }))

export interface HomeCashGamesListProps {
  connected: boolean
  groups: CashGamesGroupList
}

const ListComponent: React.FunctionComponent<HomeCashGamesListProps> = props => {
  const { connected, groups = {} as CashGamesGroupList } = props
  const navigation = useNavigation()

  const { isLoading, filteredList, fetch, subscribe, clearList } = groups

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const [isShimmerFinished, setShimmerFinished] = useState(true)
  const timer = useRef(null)

  // console.log(filteredList)

  const self = useRef({
    isLoading,
    isRefreshing,
    connected,
    unsubscribe: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing
  self.connected = connected

  const onPress = useCallback(
    (item: HomeCashGamesItemInterface) => {
      const { isLoading, isRefreshing } = self

      if (!isLoading || !isRefreshing) {
        navigation.navigate('HomeCashGamesItemModal', { item })
      }
    },
    [navigation, self],
  )

  const onAnimationFinished = useCallback(() => {
    setShimmerFinished(true)
  }, [])

  const onRefresh = async () => {
    try {
      setRefreshing(true)
      await fetch()
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribe()

      // fix: transition animation
      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
      if (self.unsubscribe) {
        self.unsubscribe()
      }
    }
  }, [self, subscribe])

  const renderListItem = useCallback(
    ({ item }) => {
      return <ListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onPress} />
    },
    [onPress],
  )

  const isPlaceholderVisible = !isMount || isLoading

  // TODO: fix conditions
  return (
    <View style={styles.Container}>
      {isPlaceholderVisible ? (
        <LoadProgress visible={true} />
      ) : (
        <AnimatedList
          isEmptyList={!filteredList.length && isShimmerFinished && !isPlaceholderVisible}
          shouldAnimate={!isLoading && !isRefreshing && isShimmerFinished && !isPlaceholderVisible}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          contentContainerStyle={styles.FlatList}
          data={isLoading && isPlaceholderVisible && !isRefreshing ? placeholderData : filteredList}
          bounces={true}
          overScrollMode={'always'}
          scrollPosition={null}
          scrollEnabled={!(isRefreshing || isLoading)}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={<Text>No tables match your filter criteria.</Text>}
          scrollEventThrottle={16}
          ListHeaderComponentStyle={
            [
              styles.FlatListHeader,
              Device.isIOS ? { zIndex: !isShimmerFinished ? 1 : -1 } : { elevation: !isShimmerFinished ? 1 : 0 },
            ] as ViewStyle
          }
          // ListHeaderComponent={
          //   <Placeholder
          //     onAnimationFinished={onAnimationFinished}
          //     containerStyle={styles.Placeholder}
          //     visible={isPlaceholderVisible && !isRefreshing}
          //     placeholders={placeholdersData}
          //     itemsOnOneTile={7}
          //     tileHeight={ITEM_HEIGHT}
          //   />
          // }
        />
      )}
    </View>
  )
}

export const List: React.FunctionComponent<HomeCashGamesListProps> = observer(ListComponent)
