import React, { useEffect } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useStores } from '@models'
import { useTheme } from '@theme'

import { AccountLedger } from '../../screens/cashier-balance-details/components/account-ledger/account-ledger'
import { Summary } from '../../screens/cashier-balance-details/components/summary/summary'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device } from '@utils'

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

export const CashierBalanceDetailsTopNavigator: React.FunctionComponent<BalanceDetailsProps> = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  const rootStore = useStores()
  const { getWithDrawableBalance } = rootStore.LockedAmountStore

  useEffect(() => { getWithDrawableBalance(screenId) }, [])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorLow
      }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
        />
      ))}
    </Tab.Navigator>
  )
}
