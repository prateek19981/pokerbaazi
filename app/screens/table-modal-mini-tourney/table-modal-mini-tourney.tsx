import React, { FunctionComponent as Component, memo } from 'react'
import { View } from 'react-native'
import Modal from 'react-native-modal'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { styles } from './table-modal-mini-tourney.styles'

import { colors } from '@theme'
import { Device } from '@utils'

import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { TableModalMiniTourneyProps } from './table-modal-mini-tourney.props'

const Tab = createMaterialTopTabNavigator()

export const TableModalMiniTourney: Component<TableModalMiniTourneyProps> = memo(props => {
  return (
    <Modal
      backdropColor={colors.palette.black90}
      useNativeDriver={false}
      isVisible={props.visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['right']}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onSwipeComplete={() => {
        props.toggleModal()
      }}
      animationIn={'slideInRight'}
      animationOut={'slideOutRight'}
      onBackdropPress={() => {
        props.toggleModal()
      }}
      style={styles.Modal}
    >
      <View style={styles.Header}>
        <TourneyHeader/>
      </View>
      <View style={styles.BottomContainer}>
        <Tab.Navigator
          initialLayout={styles.BottomNavigator}
          tabBarOptions={{
            activeTintColor: colors.palette.white,
            style: Device.isIOS
              ? styles.TabBarIOS
              : styles.TabBarAndroid,
            indicatorStyle: styles.Indicator,
            inactiveTintColor: colors.palette.white,
            labelStyle: styles.TabBarLabel,
            pressColor: 'transparent'
          }}
        >
          <Tab.Screen name="Ranking" component={RankingList}/>
          <Tab.Screen name="Prize" component={PrizeList}/>
          <Tab.Screen name="Tables" component={TableList}/>
          <Tab.Screen name="Blinds" component={BlindList}/>
        </Tab.Navigator>
      </View>
    </Modal>
  )
})
