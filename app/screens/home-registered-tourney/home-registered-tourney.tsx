import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, View, FlatList, RefreshControl } from 'react-native'
import { observer } from 'mobx-react-lite'
import { LoadProgress, ScreenHeader } from '@components'
import { styles } from './home-registered-tourney.style'
import { useStores } from '@models'
import { LobbyType } from '../../models/constants'
import * as Haptics from 'expo-haptics'
import { useNavigation } from '@react-navigation/native'
import { TourneyListItem } from '../../components/tourney-list-item/tourney-list-item'

export interface RegisteredTourneyProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

const customProps = {
  title: 'Registered Tournaments',
}

export const HomeRegisteredTourney: React.FunctionComponent<RegisteredTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    isLoading,
    fetchRegisteredTourney,
    subscribeRt,
    clearRegisteredTourneyList,
    rtList
  } = store.HomeTourneysList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const getTourneyList = async() => {
    try {
      setRefreshing(true)
      await fetchRegisteredTourney(LobbyType.tourney)
    } finally {
      setRefreshing(false)
    }
  }

  const onRefresh = useRef(async () => {
    getTourneyList()
  }).current

  useEffect(() => {
    return () => {
      clearRegisteredTourneyList()
    }
  }, [clearRegisteredTourneyList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribeRt(LobbyType.tourney)

      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)

      const unsubscribeVibration = props.navigation.addListener('tabPress', e => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      })
      return unsubscribeVibration
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
      if (self.unsubscribe) {
        self.unsubscribe()
      }
    }
  }, [self, subscribeRt, props.navigation])

  const isPlaceholderVisible = !isMount || isLoading

  const _renderListItem = ({ item, index }) => {
    return (
      <TourneyListItem
        gameCardTitle={item.name}
        gameCardIcon={Math.ceil(index % 2) + 1}
        featured={item.featured}
        totalValue={item.winAmount}
        totalPlayersCount={item.playerCount}
        minBuyInValue={item.buyIn}
        currentDate={item.startTime}
        preset={item.status}
        onPress={() => {
          navigation.navigate('HomeTourneyDetails', {
            item: {
              status: item.status,
              tourneyId: item.tourneyId,
              serverId: item.serverId,
              gameType: item.gameType,
              serverUrl: item.serverUrl,
              name: item.name,
            },
          })
        }}
        showTicket={true}
      />
    ) }

  const _renderHeaderComponent = () => {
    return (
      <View style={styles.headerView} />
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={customProps.title}
      />
      {isPlaceholderVisible
        ? <LoadProgress visible={true} />
        : <FlatList
          data={rtList}
          renderItem={_renderListItem}
          keyExtractor={item => item}
          bounces={true}
          maxToRenderPerBatch={20}
          overScrollMode={'always'}
          ListHeaderComponent={_renderHeaderComponent}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
        />}
    </View>
  )
})
