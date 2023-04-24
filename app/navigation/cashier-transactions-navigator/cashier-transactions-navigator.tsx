import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { TransactionType } from '@constants'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

interface TabType {
  name: string
  transactionType: TransactionType
}

const tabs: TabType[] = [
  { name: 'Deposits', transactionType: 'DEPOSIT' },
  { name: 'Withdrawals', transactionType: 'WITHDRAWALS' },
  { name: 'Cashback', transactionType: 'CASHBACK' },
  { name: 'Fantasy Cricket', transactionType: 'FANTASY_CRICKET' },
  { name: 'Commission', transactionType: 'COMMISSION' },
  { name: 'TDS', transactionType: 'TDS' },
  { name: 'Bonus', transactionType: 'BONUS' },
  // { name: 'Rewards', transactionType: 'REWARDS' },
  { name: 'Tournament Figures', transactionType: 'TOURNEY_WIN_REFUND' },
]

export interface CashierTransactionsTopNavigatorProps {
  ListComponent: FunctionComponent<any>
  onRevert: any;
  route: {
    params: {
      tab?: string
    }
  }
}

export const CashierTransactionsTopNavigator: React.FunctionComponent<CashierTransactionsTopNavigatorProps> = (props) => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2.9)

  const { route, onRevert, ListComponent } = props
  const { tab } = route?.params || {}

  return (
    <Tab.Navigator
      initialRouteName={tab}
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorLow
      }}
    >
      {
        tabs.map(({ name, transactionType }) => {
          return (
            <Tab.Screen key={name} name={name}>
              {
                () => <ListComponent transactionType={transactionType} onRevert={onRevert} />
              }
            </Tab.Screen>
          )
        })
      }
    </Tab.Navigator>
  )
}
