import * as React from 'react'
import { View } from 'react-native'
import { styles } from './cashier-transactions.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Bonuses } from './components/bonuses/bonuses'
import { Commissions } from './components/commissions/commissions'
import { RealCash } from './components/real-cash/real-cash'
import { Rewards } from './components/rewards/rewards'
import { Tds } from './components/tds/tds'
import { Deposits } from './components/deposits/deposits'
import { Withdrawals } from './components/withdrawals/withdrawals'
import { colors } from '../../../app/theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { Tabs } from './components/tabs/tabs'

const Tab = createMaterialTopTabNavigator()

export interface CashierTransactionsProps {}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = () => {
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Transactions'} />
      <View style={styles.NavigationContainer}>
        <Tab.Navigator initialLayout={styles.InitialLayout} tabBar={ props => <Tabs {...props} />}>
          <Tab.Screen name="Deposits" component={Deposits} />
          <Tab.Screen name="Withdrawals" component={Withdrawals} />
          <Tab.Screen name="TDS" component={Tds} />
          <Tab.Screen name="Bonus" component={Bonuses} />
        </Tab.Navigator>
      </View>
    </View>
  )
}
