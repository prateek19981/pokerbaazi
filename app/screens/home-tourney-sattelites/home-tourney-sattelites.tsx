import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'

import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '../../components'

import { styles } from './home-tourneys.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'

import { useStores } from '@models'
import { TourneyListItem as ListItem } from '../../components/tourney-list-item/tourney-list-item'
import { useNavigation } from '@react-navigation/native'

const Tab = createMaterialTopTabNavigator()

export interface TourneySatteliteListingProps {
  navigation: any
}

const customProps = {
  title: 'Satellites',
}

const ITEM_HEIGHT = 102

export const TourneySatelliteListing: React.FunctionComponent<TourneySatteliteListingProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const navigation = useNavigation()

  const { getTourneyDetails } = store.HomeTourneysDetails
  const tourney = store.HomeTourneysDetails
  const { isLoading, satelliteTourneyList } = tourney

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
          tourney.clearData()

          navigation.navigate('HomeTourneyDetails', {
            item: {
              status: item.tourneyStatus,
              tourneyId: item.tourneyId,
              serverId: item.serverId,
              serverUrl: item.serverUrl,
              name: item.tourneyName,
            },
          })
        }}
      />
    )
  }

  useEffect(() => {
    return () => {
      // task.cancel()
      if (unsubscribe.current) {
        unsubscribe.current()
      }
    }
  }, [getTourneyDetails])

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

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={customProps.title}
        // rightComponent={getRightComponent()}
      />

      <FlatList
        data={satelliteTourneyList}
        renderItem={_renderListItem}
        getItemLayout={getItemLayout}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  )
})
