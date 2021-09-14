import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Deposits } from '../../screens/cashier-transactions/components/deposits/deposits'
import { Withdrawals } from '../../screens/cashier-transactions/components/withdrawals/withdrawals'
import { Rewards } from '../../screens/cashier-transactions/components/rewards/rewards'
import { Commissions } from '../../screens/cashier-transactions/components/commissions/commissions'
import { Tds } from '../../screens/cashier-transactions/components/tds/tds'
import { Bonuses } from '../../screens/cashier-transactions/components/bonuses/bonuses'
import { styles } from './cashier-transactions-navigator.styles'
import { colors } from '@theme'
import { FantasyCricket } from '../../screens/cashier-transactions/components/fantasy-cricket/fantasy-cricket'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Deposits', component: Deposits, },
  { name: 'Withdrawals', component: Withdrawals, },
  { name: 'Rewards', component: Rewards, },
  { name: 'Commission', component: Commissions, },
  { name: 'TDS', component: Tds, },
  { name: 'Bonus', component: Bonuses, },
  { name: 'Fantasy Cricket', component: FantasyCricket, },
]

export interface CashierTransactionsTopNavigatorProps {
  onRevert: any;
  route: {
    params: {
      tab?: string
    }
  }
}

export const CashierTransactionsTopNavigator: React.FunctionComponent<CashierTransactionsTopNavigatorProps> = (props) => {
  const { route, onRevert } = props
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
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name}>
          {() => ['Withdrawals', 'Commission'].includes(tab.name) ? <tab.component onRevert={onRevert}/> : <tab.component/>}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
