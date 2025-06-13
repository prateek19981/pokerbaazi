import { GAME_TYPE } from '@constants'
import React, { FC, JSX, useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { TourneyListItem } from '@components'
import { useStores } from '@models'
import { TabScreenProps } from '../tab-screen.props'

import { makeStyles } from './sattelites.styles'
import { useTheme } from '@theme'
import { SatelliteNudge } from '../sattelite-nudge/sattelite-nudge'

const ITEM_HEIGHT = 102

export const Sattelites: FC<TabScreenProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, showMainSatelliteNudge } = props
  const parentTourney: TourneyType | undefined = tourneyDetails?.parentTourney || undefined
  const satelliteList: TourneyType[] = (tourneyDetails?.satelliteList || []) as TourneyType[]

  const { showSatelliteNudge } = store.HomeTourneysDetails

  const satelliteNudgeStatus = !showMainSatelliteNudge && showSatelliteNudge && (satelliteList?.length > 0 || parentTourney)

  const onTourneyPress = useRef((tourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        isNGE: true,
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverUrl,
        gameType: GAME_TYPE.TOURNAMENT,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        lobbyName: tourney.lobbyName,
        tourneyShortName: tourney.tourneyShortName,
        tournamentType: tourney.tournamentType
      }
    })
    navigation.dispatch(pushAction)
  }).current

  const renderListItem = useCallback(({ item }: { item: TourneyType }): JSX.Element => (
    <TourneyListItem
      tourney={item}
      onPress={onTourneyPress}
      isNewListing={true}
    />
  ), [onTourneyPress])

  const getItemLayout = (_: ArrayLike<TourneyType> | undefined | null, index: number): { length: number; offset: number; index: number } => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index
  })

  const keyExtractor = (tourney: { tourneyId: number }): string => String(tourney.tourneyId)

  return (
    <View style={styles.Container}>
      <FlatList
        data={satelliteList}
        renderItem={renderListItem}
        getItemLayout={getItemLayout}
        keyExtractor={keyExtractor}
      />
      {satelliteNudgeStatus ? <SatelliteNudge /> : null}
    </View>
  )
})
