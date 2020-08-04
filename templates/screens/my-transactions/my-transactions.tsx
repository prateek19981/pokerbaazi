import * as React from 'react'
import { StatusBar, View } from 'react-native'
import styles from './my-transactions.styles'
import { NavigationContainer } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Bonus, Commissions, RealCash, Rewards, Tds } from './screens'
import { colors } from '../../../app/theme'

const Tab = createMaterialTopTabNavigator()

export interface MyTransactionsScreenProps {
}

export const MyTransactions: React.FunctionComponent<MyTransactionsScreenProps> = (() => {
  return (
    <View style={styles.MainContainer}>
      <StatusBar barStyle="light-content" translucent backgroundColor={colors.palette.transparent}/>
      <View style={styles.WrapperNavigationContainer}>
        <NavigationContainer independent>
          <Tab.Navigator
            initialLayout={styles.InitialLayout}
            tabBarOptions={{
              style: styles.TabBarStyle,
              indicatorStyle: styles.IndicatorStyle,
              showIcon: true,
              activeTintColor: colors.palette.blue_04,
              inactiveTintColor: colors.palette.grey_9D,
              labelStyle: styles.LabelStyle,
              iconStyle: styles.IconStyle,
              pressColor: colors.palette.transparent,
            }}
          >
            <Tab.Screen name="Real Cash" component={RealCash}/>
            <Tab.Screen name="Commissions" component={Commissions}/>
            <Tab.Screen name="Rewards" component={Rewards}/>
            <Tab.Screen name="TDS" component={Tds}/>
            <Tab.Screen name="Bonus" component={Bonus}/>
          </Tab.Navigator>
        </NavigationContainer>
      </View>
    </View>
  )
})
