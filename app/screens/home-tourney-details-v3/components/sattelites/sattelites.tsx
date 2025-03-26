import { IParentSattyTourneyData, ITourneyDetails } from '@baazi-games/connector-services'

import { TourneyListItem } from '@components'
import { GAME_TYPE } from '@constants'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { convertParentSattyToTourneyType } from '../../utils/helper'
import { TabScreenProps } from '../tab-screen.props'

import { makeStyles } from './sattelites.styles'

const ITEM_HEIGHT = 102

export const Sattelites: FC<TabScreenProps> = observer((props) => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props
  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { satelliteTourneyList = [] } = tournamentDetails

  const onTourneyPress = useRef((tourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        ...tourney,
        isNGE: true,
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverUrl,
        gameType: GAME_TYPE.TOURNAMENT,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        lobbyName: tourney.lobbyName,
        tourneyShortName: tourney.tourneyShortName
      }
    })
    navigation.dispatch(pushAction)
  }).current

  const renderListItem = useCallback(
    ({ item }: { item: IParentSattyTourneyData }): JSX.Element => {
      const convertedTourney: TourneyType = convertParentSattyToTourneyType(item)
      return <TourneyListItem tourney={convertedTourney} onPress={onTourneyPress} isNewListing={false} />
    },
    [onTourneyPress]
  )

  const getItemLayout = (
    _: ArrayLike<IParentSattyTourneyData> | undefined | null,
    index: number
  ): { length: number; offset: number; index: number } => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index
  })

  const keyExtractor = (tourney: { tourneyId: number }): string => String(tourney.tourneyId)

  return (
    <View style={styles.Container}>
      <FlatList data={satelliteTourneyList} renderItem={renderListItem} getItemLayout={getItemLayout} keyExtractor={keyExtractor} />
    </View>
  )
})
