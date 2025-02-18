import { IParentSattyTourneyData, ITourneyDetails } from '@baazi-games/connector-services'
import { GAME_TYPE } from '@constants'
import React, { FC, JSX, useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { TourneyListItem } from '@components'
import { useStores } from '@models'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { convertParentSattyToTourneyType } from '../../utils/helper'

import { makeStyles } from './sattelites.styles'
import { useTheme } from '@theme'
import { SatelliteNudge } from '../sattelite-nudge/sattelite-nudge'

export interface SattelitesProps {
  tourney: TourneyType
  openTable: (roomId?: string) => void
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
}

const ITEM_HEIGHT = 102

export const Sattelites: FC<SattelitesProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, showMainSatelliteNudge } = props
  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { satelliteTourneyList = [], parentTourneyDetails = undefined } = tournamentDetails

  const { showSatelliteNudge } = store.HomeTourneysDetails

  const satelliteNudgeStatus = !showMainSatelliteNudge && showSatelliteNudge && (satelliteTourneyList?.length > 0 || parentTourneyDetails)

  const onTourneyPress = useRef((tourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetailsV2', {
      tourney: {
        isNGE: tourney.isNGE,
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

  const renderListItem = useCallback(({ item }: { item: IParentSattyTourneyData }): JSX.Element => {
    const convertedTourney: TourneyType = convertParentSattyToTourneyType(item)
    return (
      <TourneyListItem
        tourney={convertedTourney}
        onPress={onTourneyPress}
        isNewListing={false}
      />
    )
  }, [onTourneyPress])

  const getItemLayout = (_: ArrayLike<IParentSattyTourneyData> | undefined | null, index: number): { length: number; offset: number; index: number } => ({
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
