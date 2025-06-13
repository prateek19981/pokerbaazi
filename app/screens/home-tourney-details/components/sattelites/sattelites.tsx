import React, { FC, JSX, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { TourneyListItem } from '@components'
import { useStores } from '@models'
import { TourneyDetailsType } from '../../../../models/home-tourney-v2'

import { makeStyles } from './sattelites.styles'
import { useTheme } from '@theme'
import { SatelliteNudge } from '../sattelite-nudge/sattelite-nudge'

export interface SattelitesProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: TourneyDetailsType
  showMainSatelliteNudge?: boolean
}

const ITEM_HEIGHT = 102

export const Sattelites: FC<SattelitesProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, showMainSatelliteNudge } = props
  const { satelliteTourneyList, satelliteTourneyCount, parentTourneyDetails = [] } = tourneyDetails || {}

  const { showSatelliteNudge } = store.HomeTourneysDetails

  const satelliteNudgeStatus = !showMainSatelliteNudge && showSatelliteNudge && (satelliteTourneyCount > 0 || parentTourneyDetails.length > 0)

  const onTourneyPress = useRef((tourney) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        isNGE: tourney.isNGE,
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        lobbyName: tourney.lobbyName,
        tourneyShortName: tourney.tourneyShortName,
        tournamentType: tourney.tournamentType
      }
    })
    navigation.dispatch(pushAction)
  }).current

  const renderListItem = ({ item }): JSX.Element => (<TourneyListItem tourney={item} onPress={onTourneyPress} isNewListing={false} />)

  const getItemLayout = (_: any, index: number): { length: number; offset: number; index: number } => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index
  })

  const keyExtractor = (tourney: { tourneyId: number }): string => String(tourney.tourneyId)

  return (
    <View style={styles.Container}>
      <FlatList
        data={satelliteTourneyList}
        renderItem={renderListItem}
        getItemLayout={getItemLayout}
        keyExtractor={keyExtractor}
      />
      {satelliteNudgeStatus ? <SatelliteNudge /> : null}
    </View>
  )
})
