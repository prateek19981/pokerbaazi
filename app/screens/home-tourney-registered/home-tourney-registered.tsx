import React, { FC, JSX, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomShimmerPlaceholder, GenericErrorLottie, LoadProgress, ScreenHeader, TourneyListItem } from '@components'
import { config } from '@config'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'

import { SngListItem } from '../home-sit-and-go/components/sng-list-item/sng-list-item'
import { HomeTourneyV1 } from '../home-tourney/home-tourney-v1'
import { HomeTourneyV2 } from '../home-tourney/home-tourney-v2'

import { TourneyComponentRef } from '../home-tourney/home-tourney.props'
import { makeStyles } from './home-tourney-registered.styles'

export interface TourneyRegisteredProps {
  route: {
    params: {
      tab?: string
      lobbyType: number
      registeredTourneyList?: TourneyType[]
    }
  }
}

const customProps = {
  title: 'Registered Tournaments'
}

export const HomeTourneyRegistered: FC<TourneyRegisteredProps> = observer((props) => {
  const navigation = useNavigation()
  const { lobbyType } = props.route.params
  const store = useStores()

  const isSng = lobbyType === LOBBY_TYPE.SNG
  const registeredTourneyList = store.HomeTourneysListStore.registeredTourneyList
  const graphQLListingEnabled = !isSng && store.AppStateStore.graphQLListingEnabled

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const tourneyRef = useRef<TourneyComponentRef>(null)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const goBack = (): void => {
    navigation.goBack()
  }

  const onTourneyRefresh = useRef(() => {
    tourneyRef.current?.fetchTourneyList(true)
  }).current

  const onTourneyPress = useRef((tourney: TourneyType) => {
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        lobbyId: LOBBY_TYPE.TOURNEY,
        lobbyName: tourney.lobbyName,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        isNGE: tourney.isNGE
      }
    })
  }).current

  const renderListItem = ({ item }): JSX.Element => {
    if (isSng) {
      return <SngListItem tourney={item} onPress={onTourneyPress} />
    } else {
      return <TourneyListItem tourney={item} onPress={onTourneyPress} isNewListing={graphQLListingEnabled} />
    }
  }

  const renderHeaderComponent = (): JSX.Element => <View style={styles.HeaderView} />

  const renderEmptyListComponent = (): JSX.Element => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.${isSng ? 'noRegisteredSitAndGosAvailableHeading' : 'noRegisteredTournamentsAvailableHeading'}`)}
      detail={translate(`emptyStateMessages.${isSng ? 'noRegisteredSitAndGosAvailableText' : 'noRegisteredTournamentsAvailableText'}`)}
      actionText={translate(`emptyStateMessages.${isSng ? 'actionTextViewAllSitAndGos' : 'actionTextViewAllTournaments'}`)}
      lottieSource={images.image_no_results}
      isLottie={false}
      isImage={true}
      onPress={goBack}
    />
  )

  const HomeTourneyComponent = graphQLListingEnabled ? HomeTourneyV2 : HomeTourneyV1

  return (
    <View style={styles.Container}>
      <ScreenHeader title={customProps.title} />
      <HomeTourneyComponent
        ref={tourneyRef}
        listType={lobbyType === LOBBY_TYPE.PRACTICE_GAME ? 'FREE_ROLL' : 'TOURNAMENT'}
        setRefreshing={setRefreshing}
        setIsLoading={setIsLoading}
        lobbyType={lobbyType}
      />
      {isLoading && !isRefreshing
        ? (
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            : <LoadProgress />
        )
        : (
          <FlatList
            data={registeredTourneyList}
            renderItem={renderListItem}
            refreshing={isRefreshing}
            onRefresh={onTourneyRefresh}
            ListEmptyComponent={renderEmptyListComponent}
            ListHeaderComponent={renderHeaderComponent}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
          />
        )}
    </View>
  )
})
