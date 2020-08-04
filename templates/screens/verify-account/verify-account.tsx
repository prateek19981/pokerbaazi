import * as React from 'react'
import { StatusBar, View } from 'react-native'

import styles from './verify-account.styles'
import { colors } from '../../../app/theme'

import { Account } from './screens/account/account'
import { AddressProof } from './screens/address-proof/address-proof'
import { Pan } from './screens/pan/pan'
import { BankAccount } from './screens/bankAccount/bank-account'

import { NavigationContainer } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import device from '../../../app/utils/device'

const Tab = createMaterialTopTabNavigator()

export interface VerifyAccountProps {
}

export const VerifyAccount: React.FunctionComponent<VerifyAccountProps> = (props => {
  const width = device.screenWidth

  return (
    <View style={styles.Root}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.transparent}/>
      <View style={styles.NavigatorContainer}>
        <NavigationContainer independent={true}>
          <Tab.Navigator
            initialLayout={{ width: width, height: 100 }}
            tabBarOptions={{
              style: styles.Primary,
              indicatorStyle: {
                height: 3,
                width: 52,
                backgroundColor: colors.palette.blue_04,
                marginHorizontal: (width / 4 - 52) / 2,
              },
              showIcon: true,
              activeTintColor: colors.palette.blue_04,
              inactiveTintColor: 'grey',
              labelStyle: {
                fontSize: 12,
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: -4,
              },
              iconStyle: { height: 20, justifyContent: 'center', alignItems: 'center' },
              pressColor: 'transparent',
            }}
          >
            <Tab.Screen name="Account" component={Account}/>
            <Tab.Screen name="Address Proof" component={AddressProof}/>
            <Tab.Screen name="Pan" component={Pan}/>
            <Tab.Screen name="Bank Account" component={BankAccount}/>
          </Tab.Navigator>
        </NavigationContainer>
      </View>
    </View>
  )
})
