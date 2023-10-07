import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { useTheme } from '@theme'
import { TransactionsConfig, TransactionType } from '@constants'
import { Device } from '@utils'

import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()

interface TabType {
  transactionType: TransactionType
}

const tabs: TabType[] = [
  { transactionType: TransactionType.DEPOSIT },
  { transactionType: TransactionType.WITHDRAWALS },
  { transactionType: TransactionType.LEADERBOARD },
  { transactionType: TransactionType.CASHBACK },
  // { transactionType: TransactionType.FANTASY_CRICKET },
  { transactionType: TransactionType.COMMISSION },
  { transactionType: TransactionType.TDS },
  { transactionType: TransactionType.BONUS },
  // { transactionType: TransactionType..REWARDS },
  { transactionType: TransactionType.TOURNEY_WIN_REFUND },
]

export interface CashierTransactionsTopNavigatorProps {
  ListComponent: FunctionComponent<any>
  onRevert: any;
  route: {
    params: {
      tab?: string
      shouldFetchLastTransaction?: boolean
    }
  }
}

export const CashierTransactionsTopNavigator: React.FunctionComponent<CashierTransactionsTopNavigatorProps> = (props) => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2.9)
  topTabBarScreenOptions.tabBarLabelStyle.fontSize = 11

  const { route, onRevert, ListComponent } = props
  const { tab, shouldFetchLastTransaction } = route?.params || {}

  return (
    <Tab.Navigator
      initialRouteName={tab}
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorHigh
      }}
    >
      {
        tabs.map(({ transactionType }) => {
          const name = TransactionsConfig[transactionType].title
          return (
            <Tab.Screen key={name} name={name}>
              {
                () => <ListComponent transactionType={transactionType} onRevert={onRevert} shouldFetchLastTransaction={shouldFetchLastTransaction} />
              }
            </Tab.Screen>
          )
        })
      }
    </Tab.Navigator>
  )
}
