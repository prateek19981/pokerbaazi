import React, { useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomShimmerPlaceholder, GenericErrorLottie, LoadProgress, ScreenHeader, TourneyListItem } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

import { makeStyles } from './home-tourney-registered.style'
import { LOBBY_TYPE } from '@constants'
import { SngListItem } from '../home-sit-and-go/components/sng-list-item/sng-list-item'
import { useTheme } from '@theme'
import { config } from '@config'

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
  const { registeredTourneyList } = store.HomeTourneysListStore

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchRegisteredTourneyList = useRef(async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setIsLoading
    loaderSetter(true)
    await store.HomeTourneysListStore.fetchRegisteredTourney(lobbyType)
    loaderSetter(false)
  }).current

  const getTourneyList = useRef(async() => {
    setRefreshing(true)
    await fetchRegisteredTourneyList()
    setRefreshing(false)
  }).current

  useEffect(() => {
    if (store.isLobbyConnected) {
      fetchRegisteredTourneyList()
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    store.AuthStore.authenticateOGE(false, false)
    return () => {
      store.HomeTourneysListStore.clearRegisteredTourneyList()
    }
  }, [])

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
        (isLoading && !isRefreshing)
          ? config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            : <LoadProgress />
          : <FlatList
              data={registeredTourneyList}
              renderItem={renderListItem}
              refreshing={isRefreshing}
              onRefresh={getTourneyList}
              ListEmptyComponent={renderEmptyListComponent}
              ListHeaderComponent={renderHeaderComponent}
              scrollEventThrottle={16}
              showsVerticalScrollIndicator={false}
            />
      }
    </View>
  )
})
