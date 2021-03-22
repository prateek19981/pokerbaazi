import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors, Icon } from '@theme'
import { Tabs } from './components/tabs/tabs'
import { CashGameHandHistory } from './components/cash-game/cash-game'
import { TournamentHandHistory } from './components/tournaments/tournaments'
import { OFCHandHistory } from './components/ofc/ofc'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Drawrer.HandHistory'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Hand History'}
        rightComponent={
          <TouchableOpacity onPress={() => {}}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </TouchableOpacity>
        }
      />
      <Tab.Navigator screenOptions={{ lazy: true }} tabBar={ props => <Tabs {...props} />}>
        <Tab.Screen name={'CASH GAMES'} component={CashGameHandHistory}/>
        <Tab.Screen name={'TOURNAMENTS'} component={TournamentHandHistory}/>
        {/* Temporarily commented untill finalization */}
        {/* <Tab.Screen name={'OFC'} component={OFCHandHistory}/> */}
      </Tab.Navigator>
    </View>
  )
}
