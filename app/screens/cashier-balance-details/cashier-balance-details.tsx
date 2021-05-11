import * as React from 'react'
import { useEffect } from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Summary } from './components/summary/summary'
import { AccountLedger } from './components/account-ledger/account-ledger'
import { useStores } from '@models'
import { colors } from '@theme'
import { styles } from './cashier-balance-details.style'

const Tab = createMaterialTopTabNavigator()
const ScreenID = 'Cashier.BalanceDetail'

export interface BalanceDetailsProps {}

const tabs = [
  {
    name: 'Summary',
    component: Summary
  },
  {
    name: 'Account Ledger',
    component: AccountLedger
  }
]

export const CashierBalanceDetails: React.FunctionComponent<BalanceDetailsProps> = (props) => {
  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => { getWithDrawableBalance(ScreenID) }, [])

  const getTextStyle = (focused) => ({
    opacity: focused ? 1 : 0.5,
    color: colors.palette[focused ? 'blue67' : 'grey9E']
  })

  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <ScreenHeader title={'Balance Details'}/>
      <Tab.Navigator
        initialLayout={{}}
        screenOptions={{
          lazy: true,
          tabBarStyle: styles.TabBarStyle,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarPressOpacity: 0.6,
        }}
      >
        {tabs.map(route => (
          <Tab.Screen
            name={route.name}
            key={route.name}
            component={route.component}
            options={{ tabBarLabel: ({ focused }) => <Text style={[styles.TextStyle, getTextStyle(focused)]}>{route.name}</Text> }}
          />
        ))}
      </Tab.Navigator>
    </SafeAreaView>
  )
}
