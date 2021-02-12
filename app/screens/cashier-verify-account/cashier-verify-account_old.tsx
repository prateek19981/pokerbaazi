import * as React from 'react'
import { View } from 'react-native'

import { styles } from './cashier-verify-account_old.styles'
import { colors } from '../../../app/theme'

import { NavigationContainer } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import device from '../../../app/utils/device'
import { Account, AddressProof, BankAccount, Pan } from './components'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { Tabs } from '../cashier-transactions/components/tabs/tabs'

const Tab = createMaterialTopTabNavigator()

export interface VerifyAccountProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const CashierVerifyAccount: React.FunctionComponent<VerifyAccountProps> = (props) => {
  const width = device.screenWidth
  const { tab } = props.route?.params || {}

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Verification'} />
      <View style={styles.NavigatorContainer}>
        <Tab.Navigator initialRouteName={tab} initialLayout={styles.InitialLayout} tabBar={ props => <Tabs {...props} />}
        >
          <Tab.Screen name="Account" component={Account} />
          <Tab.Screen name="AddressProof" component={AddressProof} options={{ tabBarLabel: 'Address Proof' }} />
          {/*<Tab.Screen name="Pan" component={Pan} />*/}
          {/*<Tab.Screen name="Bank Account" component={BankAccount} />*/}
        </Tab.Navigator>
      </View>
    </View>
  )
}
