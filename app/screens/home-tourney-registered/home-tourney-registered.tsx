import React, { FC, JSX, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFlashList, CustomShimmerPlaceholder, GenericErrorLottie, LoadProgress, ScreenHeader, TourneyListItem } from '@components'
import { config } from '@config'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'
import { TOURNEY_CARD_HEIGHT } from '../../components/tourney/tourney-list-item/tourney-list-item.styles'

import { SngListItem } from '../home-sit-and-go/components/sng-list-item/sng-list-item'
import { HomeTourneyListingGetter } from '../home-tourney/components'

import { TourneyComponentRef } from '../home-tourney/home-tourney.props'
import { getIsTourneyGraphQLEnabled, LobbyType } from '../home-tourney/use-tourney-list.ts'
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

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const tourneyRef = useRef<TourneyComponentRef>(null)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [listingAPIFailed, setListingAPIFailed] = useState(false)

  const tourneyGraphQLEnabled = !isSng && !listingAPIFailed && getIsTourneyGraphQLEnabled(LobbyType.TOURNAMENT)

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
        isNGE: tourney.isNGE,
        tournamentType: tourney.tournamentType
      }
    })
  }).current

  const renderListItem = ({ item }): JSX.Element => {
    if (isSng) {
      return <SngListItem tourney={item} onPress={onTourneyPress} />
    } else {
      return <TourneyListItem tourney={item} onPress={onTourneyPress} isNewListing={tourneyGraphQLEnabled} />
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={customProps.title} />
      <HomeTourneyListingGetter
        tourneyRef={tourneyRef}
        listType={lobbyType === LOBBY_TYPE.PRACTICE_GAME ? LobbyType.FREE_ROLL_REGISTERED : LobbyType.TOURNAMENT_REGISTERED}
        setRefreshing={setRefreshing}
        setIsLoading={setIsLoading}
        tourneyGraphQLEnabled={tourneyGraphQLEnabled}
        setListingAPIFailed={setListingAPIFailed}
        lobbyType={lobbyType}
      />
      {isLoading && !isRefreshing
        ? (
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            : <LoadProgress />
        )
        : (
          <CustomFlashList
            data={registeredTourneyList}
            estimatedItemSize={TOURNEY_CARD_HEIGHT}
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
