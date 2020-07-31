import React, { useRef, useCallback, useState, useEffect } from 'react'
import { View, Text, Dimensions, Platform } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { lobbyCashGamesListStyles as styles } from './lobby-cash-games-list.styles'
import { LobbyCashGamesListItem } from '../lobby-cash-games-list-item/lobby-cash-games-list-item'
import { LobbyCashGamesItemInterface } from './../../models/lobby-cash-games-item'
import { useStores } from '../../models/root-store'
import { AnimatedFlatList } from '../animated-flat-list/animated-flat-list'
import { PlaceholderContainer } from '../placeholder-container/placeholder-container'

const width = Dimensions.get('window').width
const isIOS = Platform.OS === 'ios'
const ITEM_HEIGHT = 108
const numberOfPlaceholders = 8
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

export interface LobbyCashGamesListProps {
  showModal: boolean,
  connected: boolean,
}

const List: React.FunctionComponent<LobbyCashGamesListProps> = (props) => {
  const { showModal, connected } = props

  const store = useStores()
  const navigation = useNavigation()
  const flatListRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isShimmerFinished, setShimmerFinished] = useState(false)

  const filteredList = store.lobbyCashGamesStore.filteredList
  const isLoading = store.lobbyCashGamesStore.wait
  const fetchList = store.lobbyCashGamesStore.fetchList

  const info = useRef({
    isLoading,
    isRefreshing,
    showModal,
    connected
  })

  info.current.isLoading = isLoading
  info.current.isRefreshing = isRefreshing
  info.current.showModal = showModal
  info.current.connected = connected

  useEffect(() => {
    setShimmerFinished(false)
    !connected && fetchList()
  }, [])

  const onTap = useCallback((item: LobbyCashGamesItemInterface) => {
    const {
      isLoading,
      isRefreshing,
      showModal,
      connected,
    } = info.current

    if (!isLoading || !isRefreshing) {
      navigation.navigate('LobbyCashGamesModal', {
        item,
        visible: showModal,
        connectionStatus: connected,
      })
    }
  }, [])

  const onAnimationFinished = useCallback(() => {
    setShimmerFinished(true)
  }, [])

  const onRefresh = () => {
    setShimmerFinished(false)
    setRefreshing(true)
    setTimeout(refreshList)
  }
  const refreshList = async () => {
    await fetchList()
    setRefreshing(false)
  }

  const renderListItem = useCallback(({ item }) => {
    return (
      <LobbyCashGamesListItem
        item={item}
        onTap={onTap}
      />
    )
  }, [])

  const isPlaceholderVisible = !isShimmerFinished || isRefreshing || isLoading

  return (
    <View style={styles.Wrapper}>
      <AnimatedFlatList
        isEmptyList={!filteredList.length && !isShimmerFinished}
        shouldAnimate={!isLoading && !isRefreshing && isShimmerFinished}
        itemHeight={ITEM_HEIGHT}
        layoutMargin={12}
        ref={flatListRef}
        contentContainerStyle={styles.FlatList}
        data={filteredList}
        bounces={true}
        overScrollMode={'always'}
        scrollEnabled={!(isRefreshing || isLoading)}
        renderItem={renderListItem}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <Text>No tables match your filter criteria.</Text>
        }
        scrollEventThrottle={16}
        ListHeaderComponentStyle={[styles.FlatListHeader,
        isIOS ? { zIndex: isPlaceholderVisible ? 1 : -1 } : { elevation: isPlaceholderVisible ? 1 : 0 }]}
        ListHeaderComponent={
          <PlaceholderContainer
            onAnimationFinished={onAnimationFinished}
            containerStyle={styles.Placeholder}
            visible={isRefreshing || isLoading}
            placeholders={placeholdersData}
            itemsOnOneTile={7}
            tileHeight={ITEM_HEIGHT}
          />
        }
      />

    </View >
  )
}

export const LobbyCashGamesList: React.FunctionComponent<LobbyCashGamesListProps> = observer(List)
