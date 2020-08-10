import React, { FunctionComponent as Component, memo } from 'react'
import { observer } from 'mobx-react-lite'
import { Platform, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import Modal from 'react-native-modal'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from '../models'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { styles } from './table-modal-mini-tourney.styles'

import { colors } from '../../../app/theme'
import { Device } from '../../../app/utils'

import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { TableModalMiniTourneyProps } from './table-modal-mini-tourney.props'

const isIOS = Platform.OS === 'ios'
const Tab = createMaterialTopTabNavigator()

export const TableModalMiniTourney: Component<TableModalMiniTourneyProps> = memo(({ ...props }) => {
  const navigation = useNavigation()
  return (
    <Modal
      backdropColor={colors.palette.black90}
      useNativeDriver={false}
      isVisible={props.visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['right']}
      // swipeThreshold={100}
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
      <View style={{ width: '80%', left: '20%' }}>
        <TourneyHeader />
      </View>
      <View style={{ flex: 1, width: '80%', left: '20%' }}>
        <Tab.Navigator
          initialLayout={{ width: 300, height: 100 }}
          tabBarOptions={{
            activeTintColor: colors.palette.white,
            style: isIOS
              ? { backgroundColor: colors.palette.black }
              : {
                paddingBottom: 0,
                height: Device.tabBarHeight,
                backgroundColor: colors.palette.black,
              },
            indicatorStyle: {
              height: 3,
              // width: 52,
              borderRadius: 4,
              backgroundColor: colors.palette.blue,
              // marginHorizontal: (width / 4 - 52) / 2,
            },
            inactiveTintColor: colors.palette.white,
            labelStyle: { fontSize: 12, justifyContent: 'center', alignItems: 'center' },
            pressColor: 'transparent',
            // upperCaseLabel: false,

            // safeAreaInsets: isIOS ? {} : { bottom: 0 },
          }}
        >
          <Tab.Screen name="Ranking" component={RankingList}/>
          <Tab.Screen name="Prize" component={PrizeList} />
          <Tab.Screen name="Tables" component={TableList} />
          <Tab.Screen name="Blinds" component={BlindList}/>
        </Tab.Navigator>
      </View>
    </Modal>
  )
})
