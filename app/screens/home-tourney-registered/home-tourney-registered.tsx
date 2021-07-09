import React, { useEffect, useRef, useState } from 'react'
import { FlatList, InteractionManager, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { GenericErrorLottie, LoadProgress, ScreenHeader, TourneyListItem } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, images } from '@utils'

import { styles } from './home-tourney-registered.style'
import { LobbyType } from '../../models/constants'
import { SngListItem } from '../home-sit-and-go/components/sng-list-item/sng-list-item'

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

export const HomeTourneyRegistered: React.FunctionComponent<TourneyRegisteredProps> = observer(props => {
  const navigation = useNavigation()
  const lobbyType = props.route.params.lobbyType
  const store = useStores()
  const isSng = lobbyType === LobbyType.sng
  const { isRegisteredTourneyLoading, registeredTourneyList, showTourneyLoader } = store.HomeTourneysListStore

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const fetchRegisteredTourneyList = async () => {
    await store.HomeTourneysListStore.fetchRegisteredTourney(lobbyType)
  }

  const getTourneyList = async() => {
    setRefreshing(true)
    await fetchRegisteredTourneyList()
    setRefreshing(false)
  }

  useEffect(() => {
    // For immediately showing loader on tourney listing page when going back
    if (!showTourneyLoader && isMount) {
      store.HomeTourneysListStore.setShowTourneyLoader(true)
    }
  }, [isMount])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      await fetchRegisteredTourneyList()
      timer.current = setTimeout(() => { setMount(true) }, 200)
    })
    const removeListener = props.navigation.addListener('tabPress', () => {
      store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
    })

    return () => {
      task.cancel()
      store.HomeTourneysListStore.clearRegisteredTourneyList()
      clearTimeout(timer.current)
      removeListener()
    }
  }, [])

  const isPlaceholderVisible = !isMount || isRegisteredTourneyLoading

  const onTourneyPress = useRef(tourney => {
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
      }
    })
  }).current

  const renderListItem = ({ item }) => {
    if (isSng) {
      return (
        <SngListItem
          maxPlayers={item.maxPlayers}
          tournamentMaxPlayers={item.tournamentMaxPlayers}
          remainingPlayersCount={item.remainingPlayersCount}
          totalValue={item.winAmount}
          totalPlayersCount={item.playerCount}
          minBuyInValue={item.buyIn}
          startTime={item.startTime}
          preset={item.status}
          onPress={() => {
            navigation.navigate('HomeTourneyDetails', {
              tourney: {
                status: item.status,
                tourneyId: item.tourneyId,
                serverId: item.serverId,
                gameType: item.gameType,
                serverUrl: item.serverUrl,
                tourneyName: item.name,
              },
            })
          }}
          timerTournament={item.timerTournament}
          blindIncrementInterval={item.blindIncrementInterval}
          firstRankPrize={item.firstRankPrize}
          gameId={item.gameId}
          isEntryTicket={item.isEntryTicket}
          isPrizeTicket={item.isPrizeTicket}
          prizeTicketsCount={item.prizeTicketsCount}
        />
      )
    } else {
      return (<TourneyListItem tourney={item} onPress={onTourneyPress} />)
    }
  }

  const renderHeaderComponent = () => (<View style={styles.HeaderView} />)

  const goBack = () => {
    navigation.goBack()
  }

  const renderEmptyListComponent = () => {
    return (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.${isSng ? 'noRegisteredSitAndGosAvailableHeading' : 'noRegisteredTournamentsAvailableHeading'}`)}
        detail={translate(`emptyStateMessages.${isSng ? 'noRegisteredSitAndGosAvailableText' : 'noRegisteredTournamentsAvailableText'}`)}
        actionText={translate(`emptyStateMessages.${isSng ? 'actionTextViewAllSitAndGos' : 'actionTextViewAllTournaments'}`)}
        lottieSource={images['image_no_results']}
        isLottie={false}
        isImage={true}
        onPress={goBack}
      />
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={customProps.title} />
      {
        isPlaceholderVisible
          ? <LoadProgress visible={true} />
          : <FlatList
            data={registeredTourneyList}
            renderItem={renderListItem}
            bounces={true}
            maxToRenderPerBatch={20}
            overScrollMode={'always'}
            ListEmptyComponent={renderEmptyListComponent}
            ListHeaderComponent={renderHeaderComponent}
            refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getTourneyList} />}
          />
      }
    </View>
  )
})
