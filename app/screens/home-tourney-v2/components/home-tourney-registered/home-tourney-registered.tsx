import React, { useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { GenericErrorLottie, ScreenHeader } from '@components'
import { translate } from '@translate'
import { images } from '@utils'

import { makeStyles } from './home-tourney-registered.style'
import { LOBBY_TYPE, GAME_LIST_TYPE } from '@constants'
import { SngListItem } from '../../../home-sit-and-go/components/sng-list-item/sng-list-item'
import { useTheme } from '@theme'
import { TourneyListItemV2 } from '../tourney-list-item'

export interface TourneyRegisteredV2Props {
  route: {
    params: {
      tab?: string
      lobbyType?: number
      registeredTourneyList: any
    }
  }
}

const customProps = {
  title: 'Registered Tournaments'
}

export const HomeTourneyRegisteredV2: React.FunctionComponent<TourneyRegisteredV2Props> = observer(props => {
  const navigation = useNavigation()
  const { registeredTourneyList, lobbyType } = props.route.params
  const isSng = lobbyType === LOBBY_TYPE.SNG

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const onTourneyPress = useRef(tourney => {
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        lobbyId: LOBBY_TYPE.TOURNEY,
        lobbyName: tourney.lobbyName,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        isNGE: tourney.isNGE
      }
    })
  }).current

  const renderListItem = ({ item }) => {
    if (isSng) {
      return (<SngListItem tourney={item} onPress={onTourneyPress} />)
    } else {
      return (<TourneyListItemV2 tourney={item} onPress={onTourneyPress} />)
    }
  }

  const renderHeaderComponent = () => (<View style={styles.HeaderView} />)

  const goBack = () => {
    navigation.goBack()
  }

  const renderEmptyListComponent = () => (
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
      <FlatList
        data={registeredTourneyList}
        renderItem={renderListItem}
        ListEmptyComponent={renderEmptyListComponent}
        ListHeaderComponent={renderHeaderComponent}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
})
