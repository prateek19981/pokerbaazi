import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { InteractionManager, View, FlatList } from 'react-native'

import { observer } from 'mobx-react-lite'
import { InternetError, LoadProgress, ScreenHeader } from '../../components'

import { styles } from './home-tourneys.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'

import { useStores } from '@models'
import { prop } from 'ramda'
import { ListItem, MainTourneysList } from '../home-tourneys/components'
import { useNavigation } from '@react-navigation/native'

const Tab = createMaterialTopTabNavigator()

export interface TourneySatteliteListingProps {
  navigation: any
}

const customProps = {
  title: 'Satellites',

}

export const TourneySatelliteListing: React.FunctionComponent<TourneySatteliteListingProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const navigation = useNavigation()

  const { subscribe } = store.HomeTourneysDetails
  const tourney = store.HomeTourneysDetails
  const { isLoading, satelliteTourneyList } = tourney

  // header/footer, this is approved by Avneet. Do
  // not change.
  const width = Device.screenWidth

  const _renderListItem = ({ item, index }) => {
    return (
      <ListItem
        gameCardTitle={item.tourneyName}
        gameCardIcon={Math.ceil(index % 2) + 1}
        featured={false}
        totalValue={item.tourneyWinAmount}
        totalPlayersCount={item.tourneyPlayerCount}
        minBuyInValue={item.buyIn}
        currentDate={item.tourneyStartTime}
        preset={item.tourneyStatus}
        showTicket={true}
        onPress={() => {
          navigation.navigate('HomeTourneyDetails', {
            item: {
              status: item.tourneyStatus,
              tournamentId: item.tourneyId,
              serverId: item.serverId,
              serverURL: item.serverURL,
              name: item.tourneyName,
            },
          })
        }}
      />
    )
  }

  useEffect(() => {
    return () => {
      tourney.clearData()
    }
  }, [tourney])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      console.log(tourney.satelliteTourneyList)
    })

    return () => {
      task.cancel()
      if (unsubscribe.current) {
        unsubscribe.current()
      }
    }
  }, [subscribe])

  // const getRightComponent = () => (
  //   <>
  //     <TouchableOpacity
  //       activeOpacity={0.6}
  //       style={styles.IconStyle}
  //       hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
  //     >
  //       <customProps.headerIcon2/>
  //     </TouchableOpacity>
  //     <TouchableOpacity
  //       activeOpacity={0.6}
  //       onPress={infoActionMethod}
  //       style={styles.IconStyle}
  //       hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
  //     >
  //       <customProps.headerIcon3/>
  //     </TouchableOpacity>
  //   </>
  // )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={customProps.title}
        // rightComponent={getRightComponent()}
      />

      <FlatList

        data={satelliteTourneyList}
        renderItem={ _renderListItem}

      />
    </View>
  )
})
