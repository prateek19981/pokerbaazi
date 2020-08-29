import React, { FunctionComponent as Component, memo, useRef } from 'react'
import { InteractionManager, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { styles } from './table-modal-mini-tourney.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { Device } from '@utils'
import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { TableModalMiniTourneyProps } from './table-modal-mini-tourney.props'
import { useFocusEffect } from '@react-navigation/native'
import { SwipeModal } from '@components'

const tournamentId = 411670
const serverId = 3
const gameType = 2
const serverURL = 'prodtour3.pokerbaazi.com:80'

export const TableModalMiniTourney: Component<TableModalMiniTourneyProps> = memo(props => {
  const { visible, onCloseModal } = props
  const store = useStores()
  const unsubscribe = useRef(null)
  const MainTourneyDetails = store.TourneyStore.MainTourneyDetails
  const subscribe = MainTourneyDetails.subscribe
  const Tab = useRef(createMaterialTopTabNavigator()).current

  useFocusEffect(() => {
    if (props.visible) {
      const task = InteractionManager.runAfterInteractions(async () => {
        unsubscribe.current = await subscribe(tournamentId, serverId, gameType, serverURL)
      })

      return () => {
        task.cancel()
        if (unsubscribe.current) {
          unsubscribe.current()
        }
      }
    }
    return undefined
  })

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      horizontal={true}
      animatedContainerStyle={{ flex: 0.75 }}
      containerStyle={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}
      contentContainerStyle={{ flex: 1 }}
    >
      <TourneyHeader />
      <View style={styles.BottomContainer}>
        <Tab.Navigator
          initialLayout={styles.BottomNavigator}
          tabBarOptions={{
            activeTintColor: colors.palette.white,
            style: Device.isIOS ? styles.TabBarIOS : styles.TabBarAndroid,
            indicatorStyle: styles.Indicator,
            inactiveTintColor: colors.palette.white,
            labelStyle: styles.TabBarLabel,
            pressColor: colors.transparent,
          }}
        >
          <Tab.Screen name="Ranking" component={RankingList} />
          <Tab.Screen name="Prize" component={PrizeList} />
          <Tab.Screen name="Tables" component={TableList} />
          <Tab.Screen name="Blinds" component={BlindList} />
        </Tab.Navigator>
      </View>
    </SwipeModal>
  )
})
