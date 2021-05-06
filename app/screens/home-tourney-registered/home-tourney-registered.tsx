import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, View, FlatList, RefreshControl, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import { GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { styles } from './home-tourney-registered.style'
import { useStores } from '@models'
import { LobbyType } from '../../models/constants'
import * as Haptics from 'expo-haptics'
import { useNavigation } from '@react-navigation/native'
import { TourneyListItem } from '../../components/tourney-list-item/tourney-list-item'
import { translate } from '../../i18n'
import { images } from '@utils'

export interface TourneyRegisteredProps {
  navigation: any
  route: {
    params: {
      tab?: string
      lobbyType?: number
    }
  }
}

const customProps = {
  title: 'Registered Tournaments',
}
const noResultsImage = images['image_no_results']

export const HomeTourneyRegistered: React.FunctionComponent<TourneyRegisteredProps> = observer(props => {
  const navigation = useNavigation()

  const store = useStores()
  const {
    isRegisteredTourneyLoading,
    fetchRegisteredTourney,
    clearRegisteredTourneyList,
    registeredTourneyList,
    showTourneyLoader,
    setShowTourneyLoader
  } = store.HomeTourneysList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const self = useRef({
    isLoading: isRegisteredTourneyLoading,
    isRefreshing,
  }).current

  self.isLoading = isRegisteredTourneyLoading
  self.isRefreshing = isRefreshing

  const getTourneyList = async() => {
    try {
      setRefreshing(true)
      await fetchRegisteredTourney(props.route.params.lobbyType)
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    // For immediately showing loader on tourney listing page when going back
    if (!showTourneyLoader && isMount) {
      setShowTourneyLoader(true)
    }
  }, [isMount])

  useEffect(() => {
    return () => {
      clearRegisteredTourneyList()
    }
  }, [clearRegisteredTourneyList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      await fetchRegisteredTourney(props.route.params.lobbyType)

      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)

      const unsubscribeVibration = props.navigation.addListener('tabPress', e => {
        store.PokerTables.isVibrationSelected && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      })
      return unsubscribeVibration
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
    }
  }, [])

  const isPlaceholderVisible = !isMount || isRegisteredTourneyLoading

  const renderListItem = ({ item, index }) => {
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

  const renderHeaderComponent = () => (<View style={styles.HeaderView} />)

  const goBack = () => {
    navigation.goBack()
  }

  const renderEmptyListComponent = () => {
    return (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noRegisteredTournamentsAvailableHeading`)}
        detail={translate(`emptyStateMessages.noRegisteredTournamentsAvailableText`)}
        actionText={translate(`emptyStateMessages.actionTextViewAllTournaments`)}
        lottieSource={noResultsImage}
        isLottie={false}
        isImage={true}
        onPress={goBack}
      />
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={customProps.title} />
      {isPlaceholderVisible
        ? <LoadProgress visible={true} />
        : <FlatList
          data={registeredTourneyList}
          renderItem={renderListItem}
          keyExtractor={item => item}
          bounces={true}
          maxToRenderPerBatch={20}
          overScrollMode={'always'}
          ListEmptyComponent={renderEmptyListComponent}
          ListHeaderComponent={renderHeaderComponent}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getTourneyList} />}
        />}
    </View>
  )
})
