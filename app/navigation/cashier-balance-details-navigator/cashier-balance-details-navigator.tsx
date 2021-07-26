import * as React from 'react'
import { useEffect } from 'react'
import { Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { AccountLedger, } from '../../screens/cashier-balance-details/components/account-ledger/account-ledger'
import { Summary } from '../../screens/cashier-balance-details/components/summary/summary'
import { useStores } from '@models'
import { colors } from '@theme'
import { styles } from './cashier-balance-details-navigator.styles'

const Tab = createMaterialTopTabNavigator()
const screenId = 'Cashier.BalanceDetail'

export interface BalanceDetailsProps {}

const tabs: any[] = [
  {
    name: 'Summary',
    component: Summary
  },
  {
    name: 'Account Ledger',
    component: AccountLedger
  }
]

export const CashierBalanceDetailsTopNavigator: React.FunctionComponent<BalanceDetailsProps> = (props) => {
  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => { getWithDrawableBalance(screenId) }, [])

  const getTextStyle = (focused) => ({
    opacity: focused ? 1 : 0.5,
    color: colors.palette[focused ? 'blue67' : 'grey9E']
  })

  return (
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
  )
}
