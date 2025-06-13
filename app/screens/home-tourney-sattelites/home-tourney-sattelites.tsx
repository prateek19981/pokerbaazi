import React, { useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { ScreenHeader, TourneyListItem } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './home-tourneys.styles'

const ITEM_HEIGHT = 102

const getItemLayout = (_: TourneyType[], index: number): { length: number; offset: number; index: number } => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index
})

const keyExtractor = (tourney: TourneyType): string => String(tourney.tourneyId)

export const TourneySatelliteListing = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { satelliteTourneyList } = store.HomeTourneysDetails

  const onTourneyPress = useRef((tourney: TourneyType) => {
    store.HomeTourneysDetails.clearData()
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        tournamentType: tourney.tournamentType
      }
    })
  }).current

  const renderListItem = ({ item }): React.JSX.Element => <TourneyListItem tourney={item} onPress={onTourneyPress} />

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Satellites'} />
      <FlatList data={satelliteTourneyList} renderItem={renderListItem} getItemLayout={getItemLayout} keyExtractor={keyExtractor} />
    </View>
  )
})
