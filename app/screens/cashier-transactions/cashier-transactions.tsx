import * as React from 'react'
import { View } from 'react-native'
import { styles } from './cashier-transactions.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Bonuses, Commissions, RealCash, Rewards, Tds } from './components'
import { colors } from '../../../app/theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'

const Tab = createMaterialTopTabNavigator()

export interface CashierTransactionsProps {}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = () => {
  return (
    <View style={styles.MainContainer}>
      <ScreenHeader title={'Transactions'} />
      <View style={styles.WrapperNavigationContainer}>
        <Tab.Navigator
          initialLayout={styles.InitialLayout}
          tabBarOptions={{
            style: styles.TabBarStyle,
            indicatorStyle: styles.IndicatorStyle,
            showIcon: true,
            activeTintColor: colors.palette.blue04,
            inactiveTintColor: colors.palette.grey9D,
            labelStyle: styles.LabelStyle,
            iconStyle: styles.IconStyle,
            pressColor: colors.palette.transparent,
          }}
        >
          <Tab.Screen name="RealCash" component={RealCash} />
          <Tab.Screen name="Commissions" component={Commissions} />
          <Tab.Screen name="Rewards" component={Rewards} />
          <Tab.Screen name="TDS" component={Tds} />
          <Tab.Screen name="Bonus" component={Bonuses} />
        </Tab.Navigator>
      </View>
    </View>
  )
}
