import React, { useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { ScreenHeader, TourneyListItem } from '@components'
import { useStores } from '@models'

import { makeStyles } from './home-tourneys.styles'
import { useTheme } from '@theme'

export interface TourneySatellitesListingProps {
  navigation: any
}

const customProps = {
  title: 'Satellites',
}

const ITEM_HEIGHT = 102

export const TourneySatelliteListing: React.FunctionComponent<TourneySatellitesListingProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { satelliteTourneyList } = store.HomeTourneysDetails

  const onTourneyPress = useRef(tourney => {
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
      }
    })
  }).current

  const renderListItem = ({ item }) => {
    return (<TourneyListItem tourney={item} onPress={onTourneyPress} />)
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const keyExtractor = tourney => tourney.tourneyId

  return (
    <View style={styles.Container}>
      <ScreenHeader title={customProps.title} />
      <FlatList
        data={satelliteTourneyList}
        renderItem={renderListItem}
        getItemLayout={getItemLayout}
        keyExtractor={keyExtractor}
      />
    </View>
  )
})
