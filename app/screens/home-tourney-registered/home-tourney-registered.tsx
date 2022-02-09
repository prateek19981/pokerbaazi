import React, { useEffect, useRef, useState } from 'react'
import { FlatList, InteractionManager, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { GenericErrorLottie, LoadProgress, ScreenHeader, TourneyListItem } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { AppHaptics, images } from '@utils'

import { makeStyles } from './home-tourney-registered.style'
import { LOBBY_TYPE } from '@constants'
import { SngListItem } from '../home-sit-and-go/components/sng-list-item/sng-list-item'
import { useTheme } from '@theme'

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
  const isSng = lobbyType === LOBBY_TYPE.SNG
  const { isRegisteredTourneyLoading, registeredTourneyList } = store.HomeTourneysListStore

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
      return (<SngListItem tourney={item} onPress={onTourneyPress} />)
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
