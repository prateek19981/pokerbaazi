import React, { FunctionComponent as Component, memo } from 'react'
import { observer } from 'mobx-react-lite'
import { Platform, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import Modal from 'react-native-modal'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from "../models"
// import { color } from '../../../../theme'
import { GameTableTournamentHeader } from './components/game-table-tournament-header/game-table-tournament-header'
import { styles } from './mini-tournament-modal.styles'
import { Color } from '../../../app/utils/colors'
import constants from '../../../../utils/constants'
import { GameTablePrizeList } from './components/game-table-prize-list/game-table-prize-list'
import { GameTableRankingList } from './components/game-table-ranking-list/game-table-ranking-list'
import { GameTableTablesList } from './components/game-table-tables-list/game-table-tables-list'
import { GameTableBlindList } from './components/game-table-blind-list/game-table-blind-list'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { MiniTournamentModalProps } from './mini-tournament-modal.props'

const isIOS = Platform.OS === 'ios'
const Tab = createMaterialTopTabNavigator()

export const MiniTournamentModal: Component<MiniTournamentModalProps> = memo(({ ...props }) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  const navigation = useNavigation()
  return (
    <Modal
      backdropColor={'#00000099'}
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
        <GameTableTournamentHeader />
      </View>
      <View style={{ flex: 1, width: '80%', left: '20%' }}>
        <Tab.Navigator
          initialLayout={{ width: 300, height: 100 }}
          tabBarOptions={{
            activeTintColor: Color.WHITE,
            style: isIOS
              ? { backgroundColor: Color.BLACK_0F }
              : {
                  paddingBottom: 0,
                  height: constants.tabBarHeight,
                  backgroundColor: Color.BLACK_0F,
                },
            indicatorStyle: {
              height: 3,
              // width: 52,
              borderRadius: 4,
              backgroundColor: Color.BLUE_1D,
              // marginHorizontal: (width / 4 - 52) / 2,
            },
            inactiveTintColor: Color.WHITE,
            labelStyle: { fontSize: 12, justifyContent: 'center', alignItems: 'center' },
            pressColor: 'transparent',
            upperCaseLabel: false,

            // safeAreaInsets: isIOS ? {} : { bottom: 0 },
          }}
        >
          <Tab.Screen name="Ranking" component={GameTableRankingList}></Tab.Screen>
          <Tab.Screen name="Prize" component={GameTablePrizeList} />
          <Tab.Screen name="Tables" component={GameTableTablesList} />
          <Tab.Screen name="Blinds" component={GameTableBlindList}></Tab.Screen>
        </Tab.Navigator>
      </View>
    </Modal>
  )
})
