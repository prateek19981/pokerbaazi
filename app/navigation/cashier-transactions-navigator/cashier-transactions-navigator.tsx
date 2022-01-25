import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { colors } from '@theme'
import { TransactionType } from '@constants'

import { styles } from './cashier-transactions-navigator.styles'

const Tab = createMaterialTopTabNavigator()

interface TabType {
  name: string
  transactionType: TransactionType
}

const tabs: TabType[] = [
  { name: 'Deposits', transactionType: 'DEPOSIT' },
  { name: 'Withdrawals', transactionType: 'WITHDRAWALS' },
  { name: 'Fantasy Cricket', transactionType: 'FANTASY_CRICKET' },
  { name: 'Commission', transactionType: 'COMMISSION' },
  { name: 'TDS', transactionType: 'TDS' },
  { name: 'Bonus', transactionType: 'BONUS' },
  { name: 'Rewards', transactionType: 'REWARDS' }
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
  const { route, onRevert, ListComponent } = props
  const { tab } = route?.params || {}

  return (
    <Tab.Navigator initialRouteName={tab}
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
