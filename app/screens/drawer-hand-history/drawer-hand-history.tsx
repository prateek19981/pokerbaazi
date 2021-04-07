import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader, useToaster } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors, Icon } from '@theme'
import { Tabs } from './components/tabs/tabs'
import { CashGameHandHistory } from './components/cash-game/cash-game'
import { TournamentHandHistory } from './components/tournaments/tournaments'
import { OFCHandHistory } from './components/ofc/ofc'
import { styles } from '../drawer-my-career/drawer-my-career.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Drawrer.HandHistory'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = observer((props) => {
  const rootStore = useStores()
  const { showDialog } = rootStore.GamingHistoryStore
  useToaster(ScreenID, rootStore.GamingHistoryStore)

  const openDialog = () => {
    showDialog(ScreenID, DialogStateEnum.NONE, 'accountApi.gamingHistoryHeader', 'accountApi.gamingHistoryMessage')
  }

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Hand History'}
        rightComponent={
          <TouchableOpacity onPress={openDialog}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </TouchableOpacity>
        }
      />
      <Tab.Navigator
        screenOptions={{
          lazy: true,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarActiveTintColor: colors.palette.blue04,
          tabBarInactiveTintColor: colors.palette.grey9E,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarPressColor: colors.palette.transparent,
          tabBarBounces: true,
          tabBarScrollEnabled: true,
          tabBarItemStyle: styles.TabBarContentContainerStyle
        }}
      >
        <Tab.Screen name={'CASH GAMES'} component={CashGameHandHistory}/>
        <Tab.Screen name={'TOURNAMENTS'} component={TournamentHandHistory}/>
        {/* Temporarily commented untill finalization */}
        {/* <Tab.Screen name={'OFC'} component={OFCHandHistory}/> */}
      </Tab.Navigator>
    </View>
  )
})
