import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text, View, InteractionManager, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { listStyles as styles } from './list.styles'
import { ListItem } from '..'
import { LobbyCashGamesItemInterface } from '../list-item/list-item.props'
import { AnimatedFlatList, PlaceholderContainer } from '../../../../components'
import device from '../../../../utils/device'
import { CashGamesGroupList } from '../../../../models/cash-games/cash-games-group-list/list'
import { observer } from 'mobx-react-lite'

const width = device.screenWidth
const ITEM_HEIGHT = 108
const numberOfPlaceholders = 8
const isIOS = Platform.OS === 'ios'

const placeholdersData = new Array(numberOfPlaceholders).fill(0)
  .reduce((result, item, index) => {
    const offset = index * ITEM_HEIGHT
    result.push(
      { height: 21, width: 80, top: offset - 5, left: 10 },
      { height: 16, width: 80, top: offset + 34, left: 16 },
      { height: 16, width: 80, top: offset + 34, left: width / 2 - 20 - 16 },
      { height: 16, width: 80, top: offset + 34, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
      { height: 12, width: 60, top: offset + 58, left: 16 },
      { height: 12, width: 60, top: offset + 58, left: width / 2 - 20 - 16 },
      { height: 12, width: 60, top: offset + 58, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
    )
    return result
  }, [])

const placeholderData = new Array(numberOfPlaceholders)
  .fill({ isPlaceholder: true })
  .map((el, index) => ({ id: `${index}`, ...el }))

export interface LobbyCashGamesListProps {
  connected: boolean,
  groups: CashGamesGroupList
}

const ListComponent: React.FunctionComponent<LobbyCashGamesListProps> = (props) => {
  const { connected, groups = {} } = props

  const navigation = useNavigation()

  const isLoading = groups.isLoading
  const filteredList = groups.filteredList
  const getCashGameList = groups.getCashGameList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const [isShimmerFinished, setShimmerFinished] = useState(false)

  const info = useRef({
    isLoading,
    isRefreshing,
    connected,
  }).current

  info.isLoading = isLoading
  info.isRefreshing = isRefreshing
  info.connected = connected

  const onPress = useCallback((item: LobbyCashGamesItemInterface) => {
    const {
      isLoading,
      isRefreshing,
    } = info

    if (!isLoading || !isRefreshing) {
      navigation.navigate('LobbyCashGamesModal', { item })
    }
  }, [])

  const onAnimationFinished = useCallback(() => {
    setShimmerFinished(true)
  }, [])

  const onRefresh = async () => {
    try {
      setRefreshing(true)
      await getCashGameList()
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      getCashGameList()

      // fix: transition animation
      setTimeout(() => {
        setMount(true)
      }, 200)
    })

    return () => task.cancel()
  }, [])

  const renderListItem = useCallback(({ item }) => {
    return (
      <ListItem
        item={item}
        isPlaceholder={!!item.isPlaceholder}
        onPress={onPress}
      />
    )
  }, [])

  const isPlaceholderVisible = !isMount || isLoading

  return (
    <View style={styles.Wrapper}>
      <AnimatedFlatList
        isEmptyList={!filteredList.length && !isShimmerFinished && !isPlaceholderVisible}
        shouldAnimate={!isLoading && !isRefreshing && isShimmerFinished && !isPlaceholderVisible}
        itemHeight={ITEM_HEIGHT}
        layoutMargin={12}
        contentContainerStyle={styles.FlatList}
        data={isLoading && !isMount ? placeholderData : filteredList}
        bounces={true}
        overScrollMode={'always'}
        scrollPosition={null}
        scrollEnabled={!(isRefreshing || isLoading)}
        renderItem={renderListItem}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <Text>No tables match your filter criteria.</Text>
        }
        scrollEventThrottle={16}
        ListHeaderComponentStyle={[styles.FlatListHeader,
          isIOS ? { zIndex: !isShimmerFinished ? 1 : -1 } : { elevation: !isShimmerFinished ? 1 : 0 }]}
        ListHeaderComponent={
          <PlaceholderContainer
            onAnimationFinished={onAnimationFinished}
            containerStyle={styles.Placeholder}
            visible={isPlaceholderVisible && !isRefreshing}
            placeholders={placeholdersData}
            itemsOnOneTile={7}
            tileHeight={ITEM_HEIGHT}
            fadeDelay={500}
          />
        }
      />

    </View>
  )
}

export const List: React.FunctionComponent<LobbyCashGamesListProps> = observer(ListComponent)
