import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text, View, InteractionManager, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import NetInfo from '@react-native-community/netinfo'

import { styles } from './list.styles'
import { ListItem } from '../list-item/list-item'
import { MainCashGamesItemInterface } from '../list-item/list-item.props'
import { AnimatedList } from '../../../../components/animated-list/animated-list'
// import { Placeholder } from '../../../../components/placeholder/placeholder'
import { Device } from '../../../../utils'
import { CashGamesGroupList } from '../../../../models/cash-games/cash-games-group-list/list'
import { observer } from 'mobx-react-lite'
import { LoadProgress } from '../../../../components/load-progress/load-progress'
import { InternetError } from '../../../../components/internet-error/internet-error'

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

export interface MainCashGamesListProps {
  connected: boolean
  groups: CashGamesGroupList
}

const ListComponent: React.FunctionComponent<MainCashGamesListProps> = props => {
  const { connected, groups = {} } = props
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const navigation = useNavigation()

  const { isLoading, filteredList, fetch, subscribe } = groups

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const [isShimmerFinished, setShimmerFinished] = useState(true)
  const timer = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    connected,
    unsubscribe: null
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing
  self.connected = connected

  const onPress = useCallback((item: MainCashGamesItemInterface) => {
    const {
      isLoading,
      isRefreshing,
    } = self

    if (!isLoading || !isRefreshing) {
      navigation.navigate('MainCashGamesItemModal', { item })
    }
  }, [])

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
    NetInfo.fetch().then(state => {
      setInternetConnectionStatus(!state.isConnected)
    })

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
  }, [])

  const renderListItem = useCallback(({ item }) => {
    return <ListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onPress} />
  }, [])

  const isPlaceholderVisible = !isMount || isLoading

  const getConnectionStatus = () => {
    NetInfo.fetch().then(state => {
      setInternetConnectionStatus(!state.isConnected)
    })
  }
  // TODO: fix conditions
  return (
    <View style={styles.Wrapper}>
      {
        internetConnectionStatus ? (
          <InternetError connectionStatus={getConnectionStatus}/>
        ) : isPlaceholderVisible ? (
          <LoadProgress visible={true}/>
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
          />)}
    </View>
  )
}

export const List: React.FunctionComponent<MainCashGamesListProps> = observer(ListComponent)
